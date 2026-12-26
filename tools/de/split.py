"""Cuts long recordings (each one a run of lines read in the order of an export) into one mp3 per line.
   docker run --rm -v "$PWD:/w" -v "<recordings>:/rec:ro" -w /w de-tools python tools/de/split.py <export.json> <out-dir> [--verify | --words-only]
   (--words-only: just what whisper heard, for tools/de/split.js, which cuts with the local ffmpeg and checks every cut)
   The recordings are /rec/1.*, /rec/2.*, … (normal) and /rec/1ء.*, /rec/2ء.*, … (slow, «ء» from بطيء).
   1. whisper writes every word with its time (kept in <out>/words-*.json, so a new recording doesn't redo the old ones);
   2. the heard words are lined up with the export's words by a fuzzy alignment: whisper often mishears a lone word
      («Kirsche» → «Kirche», «braun» → «Brown»), and a near word still marks where the line is;
   3. a line runs from its first word to its last, and the cut between two lines goes in the pause between them (a stretch
      of quiet measured on the audio itself: word times from whisper can be a few tenths off and cut a word in half);
   4. report: every clip with its recording, its time, and how many of its words were heard. --verify also listens to
      every clip again (slow on a CPU) and writes what it heard.
   Output: <out>/normal/<hash>.mp3 and <out>/slow/<hash>.mp3, ready for `node tools/de/de.js import <out>/normal` (and --slow)."""
import sys, os, re, json, glob, subprocess, difflib, numpy as np

rows = json.load(open(sys.argv[1], encoding='utf-8'))
out = sys.argv[2]
VERIFY = '--verify' in sys.argv
LANG = sys.argv[sys.argv.index('--lang') + 1] if '--lang' in sys.argv else 'de'   # the language whisper writes (--lang en)
WORDS_ONLY = '--words-only' in sys.argv   # only write what whisper heard (words-*.json); tools/de/split.js does the cutting
# --vad-slow: whisper's voice filter on the slow recordings: without it whisper skips whole stretches of a slow recording whose
# words have long pauses between them (measured on English A1: a counting list, a spelled email, a phone number)
VAD_SLOW = '--vad-slow' in sys.argv
os.makedirs(out, exist_ok=True)
_model = None
def model():
    global _model
    if _model is None:
        from faster_whisper import WhisperModel
        _model = WhisperModel('small', device='cpu', compute_type='int8', download_root='/w/.cache/de/whisper')
    return _model

def toks(s): return re.findall(r"[a-zäöüß0-9]+", s.lower())
def sim(a, b): return 1.0 if a == b else difflib.SequenceMatcher(None, a, b).ratio()
def read16k(p):
    raw = subprocess.run(['ffmpeg', '-v', 'error', '-i', p, '-f', 's16le', '-ac', '1', '-ar', '16000', '-'], capture_output=True, check=True).stdout
    return np.frombuffer(raw, dtype=np.int16).astype(np.float32) / 32768.0

def pauses(a):
    """stretches of quiet (10 ms frames under a threshold set from the recording's own loudness), at least 0.12 s long"""
    f = 160; n = len(a) // f
    db = 10 * np.log10(np.mean(a[:n * f].reshape(n, f) ** 2, axis=1) + 1e-10)
    thr = min(-38.0, np.percentile(db, 95) - 28)
    quiet = db < thr
    res, i = [], 0
    while i < n:
        if quiet[i]:
            j = i
            while j < n and quiet[j]: j += 1
            if j - i >= 12: res.append((i * 0.01, j * 0.01))
            i = j
        else: i += 1
    return res

def cut_between(ps, a, e, s):
    """where to cut between a line that ends at e and the next that starts at s"""
    lo, hi = min(e, s) - 0.25, max(e, s) + 0.25
    cand = [p for p in ps if p[1] > lo and p[0] < hi]
    if cand:
        p = max(cand, key=lambda p: min(p[1], hi) - max(p[0], lo))
        return (max(p[0], lo) + min(p[1], hi)) / 2
    # no pause: the quietest 20 ms between them
    t0, t1 = min(e, s), max(e, s)
    i0, i1, w = int(t0 * 16000), int(t1 * 16000), 320
    best, at = 9e9, (t0 + t1) / 2
    for i in range(i0, max(i0 + 1, i1 - w), 80):
        en = float(np.mean(a[i:i + w] ** 2))
        if en < best: best, at = en, (i + w / 2) / 16000
    return at

def heard_words(files, kind):
    cache_p = os.path.join(out, f'words-{kind}.json')
    cache = json.load(open(cache_p, encoding='utf-8')) if os.path.exists(cache_p) else {}
    words, audio = [], []
    for fi, f in enumerate(files):
        a = read16k(f); audio.append(a)
        key = os.path.basename(f) + ':' + str(os.path.getsize(f))
        if key not in cache:
            vad = VAD_SLOW and kind == 'slow'
            segs, _ = model().transcribe(a, language=LANG, beam_size=5, word_timestamps=True, vad_filter=vad, vad_parameters={'min_silence_duration_ms': 300} if vad else None)
            cache[key] = [[w.word, w.start, w.end] for s in segs for w in s.words]
            json.dump(cache, open(cache_p, 'w', encoding='utf-8'), ensure_ascii=False)
        for w, s, e in cache[key]:
            for t in toks(w): words.append((t, fi, s, e))
    return words, audio

def align(R, E):
    """fuzzy global alignment of heard tokens R with expected tokens E; returns pairs (r index, e index)"""
    n, m = len(R), len(E)
    GAP = -0.6
    S = np.zeros((n + 1, m + 1), dtype=np.float32); B = np.zeros((n + 1, m + 1), dtype=np.int8)
    S[:, 0] = np.arange(n + 1) * GAP; S[0, :] = np.arange(m + 1) * GAP; B[1:, 0] = 1; B[0, 1:] = 2
    for i in range(1, n + 1):
        ri = R[i - 1]
        for j in range(1, m + 1):
            x = sim(ri, E[j - 1]); d = S[i - 1, j - 1] + (2 * x if x >= 0.5 else -1.0)
            u = S[i - 1, j] + GAP; l = S[i, j - 1] + GAP
            if d >= u and d >= l: S[i, j], B[i, j] = d, 0
            elif u >= l: S[i, j], B[i, j] = u, 1
            else: S[i, j], B[i, j] = l, 2
    pairs, i, j = [], n, m
    while i > 0 or j > 0:
        b = B[i, j]
        if i > 0 and j > 0 and b == 0: pairs.append((i - 1, j - 1, sim(R[i - 1], E[j - 1]))); i -= 1; j -= 1
        elif i > 0 and (j == 0 or b == 1): i -= 1
        else: j -= 1
    return pairs[::-1]

def run(kind):
    pat = r'^(\d+)ء\.\w+$' if kind == 'slow' else r'^(\d+)\.\w+$'
    files = sorted((f for f in glob.glob('/rec/*') if re.match(pat, os.path.basename(f))), key=lambda f: int(re.match(r'\d+', os.path.basename(f)).group()))
    if not files: print(kind + ': no recordings'); return
    words, audio = heard_words(files, kind)
    if WORDS_ONLY: print(f'{kind}: words of {len(files)} recordings'); return
    want = [(t, ri) for ri, r in enumerate(rows) for t in toks(r['tts_text'])]
    # only the export lines the recordings can reach: up to a little past the last line that is heard well
    pairs = align([w[0] for w in words], [t for t, _ in want])
    span, good = {}, {}
    for a_, b_, x in pairs:
        if x < 0.5: continue
        t, fi, s, e = words[a_]; ri = want[b_][1]
        good[ri] = good.get(ri, 0) + 1
        if ri not in span: span[ri] = [fi, s, e]
        elif span[ri][0] == fi: span[ri][1] = min(span[ri][1], s); span[ri][2] = max(span[ri][2], e)
    if not span: print(kind + ': nothing lined up'); return
    last = max(span)
    total = {}
    for _, ri in want: total[ri] = total.get(ri, 0) + 1
    # a line with no word heard sits between its neighbours, when both are in the same recording
    for ri in range(last + 1):
        if ri in span: continue
        p = next((span[x] for x in range(ri - 1, -1, -1) if x in span), None)
        q = next((span[x] for x in range(ri + 1, last + 1) if x in span), None)
        if p and q and p[0] == q[0]: span[ri] = [p[0], p[2], q[1]]
    ps = [pauses(a) for a in audio]
    d = os.path.join(out, kind); os.makedirs(d, exist_ok=True)
    rep, order = [], sorted(span)
    for n, ri in enumerate(order):
        fi, s, e = span[ri]
        prev = span[order[n - 1]] if n and span[order[n - 1]][0] == fi else None
        nxt = span[order[n + 1]] if n + 1 < len(order) and span[order[n + 1]][0] == fi else None
        a, dur = audio[fi], len(audio[fi]) / 16000
        start = cut_between(ps[fi], a, prev[2], s) if prev else max(0.0, s - 0.35)
        end = cut_between(ps[fi], a, e, nxt[1]) if nxt else min(dur, e + 0.6)
        dst = os.path.join(d, rows[ri]['file'])
        subprocess.run(['ffmpeg', '-v', 'error', '-y', '-ss', f'{start:.3f}', '-to', f'{end:.3f}', '-i', files[fi],
                        '-af', 'afade=t=in:d=0.015,areverse,afade=t=in:d=0.03,areverse', '-ac', '1', '-b:a', '48k', dst], check=True)
        heard = ''
        if VERIFY:
            segs, _ = model().transcribe(read16k(dst), language=LANG, beam_size=5)
            heard = ' '.join(x.text.strip() for x in segs)
        rep.append([rows[ri]['num'], rows[ri]['file'], os.path.basename(files[fi]), f'{start:.2f}-{end:.2f}', f'{good.get(ri, 0)}/{total[ri]}', rows[ri]['tts_text'], heard])
    with open(os.path.join(out, kind + '-report.tsv'), 'w', encoding='utf-8') as f:
        f.write('num\tfile\tfrom\ttime\twords heard\tline\theard again\n' + '\n'.join('\t'.join(r) for r in rep) + '\n')
    weak = [r[0] for r in rep if r[4].startswith('0/')]
    missing = [rows[i]['num'] for i in range(last + 1) if i not in span]
    print(f'{kind}: {len(files)} recordings, {len(rep)} clips, lines {rows[order[0]]["num"]}–{rows[last]["num"]}; '
          f'no word heard (placed between neighbours): {weak}; not placed: {missing}')

for kind in ('normal', 'slow'): run(kind)
