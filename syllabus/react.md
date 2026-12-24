# منهج React (react): 187 من 1289 بند متغطي (14٪)

اتبنى 2026-12-24 من: [react.dev: Reference (React 19.3)](https://react.dev/reference/react)، [react.dev: Learn](https://react.dev/learn)، [React Router docs](https://reactrouter.com/start/modes)، [TanStack Query docs (React)](https://tanstack.com/query/latest/docs/framework/react/overview)، [Testing Library docs](https://testing-library.com/docs/)، [Vite guide](https://vite.dev/guide/). الكورس فيه 89 درس. الملف ده بيتولّد بـ `node tools/syllabus.js react --write`، متعدّلوش بإيدك.

| النوع | في المنهج | متغطي | مذكور من غير شرح | ناقص خالص | مستبعد بسبب |
|---|---|---|---|---|---|
| واجهات المرجع (hooks و components و APIs) | 93 | 0 | 52 | 41 | 17 |
| استخدامات رسمية (Usage) | 310 | 51 | 0 | 259 | 7 |
| مشاكل وتحذيرات رسمية | 113 | 12 | 0 | 101 | 5 |
| props و methods | 181 | 20 | 69 | 92 | 177 |
| قواعد eslint | 17 | 0 | 9 | 8 | 0 |
| Rules of React | 3 | 0 | 0 | 3 | 0 |
| صفحات مسار Learn | 44 | 3 | 0 | 41 | 7 |
| مهارات (أهداف رسمية) | 147 | 83 | 0 | 64 | 2 |
| Deep Dives | 84 | 13 | 0 | 71 | 2 |
| أدلة المكتبات | 199 | 5 | 0 | 194 | 80 |
| caveats و pitfalls ومقالات الإصدارات | 98 | 0 | 0 | 98 | 0 |

## واجهات المرجع (hooks و components و APIs): ناقص 93

- **react** ناقص: `useDebugValue` `<Fragment> (<>)` `<Activity>` `<ViewTransition>` `addTransitionType` `cacheSignal` `captureOwnerStack`. مذكور من غير شرح: `useActionState` (1) `useCallback` (4) `useContext` (5) `useDeferredValue` (2) `useEffect` (22) `useEffectEvent` (2) `useId` (2) `useImperativeHandle` (1) `useInsertionEffect` (1) `useLayoutEffect` (1) `useMemo` (14) `useOptimistic` (2) `useReducer` (3) `useRef` (11) `useState` (46) `useSyncExternalStore` (4) `useTransition` (1) `<Profiler>` (1) `<StrictMode>` (8) `<Suspense>` (3) `act` (4) `cache` (7) `createContext` (4) `lazy` (6) `memo` (11) `startTransition` (2) `use` (20)
- **react-dom** ناقص: `Common (e.g. <div>)` `<option>` `<progress>` `<select>` `<link>` `<meta>` `<title>` `requestFormReset` `preconnect` `prefetchDNS` `preinit` `preinitModule` `preloadModule` `renderToStaticMarkup` `resume` `resumeToPipeableStream` `prerender` `prerenderToNodeStream` `resumeAndPrerender` `resumeAndPrerenderToNodeStream`. مذكور من غير شرح: `useFormStatus` (1) `<form>` (5) `<input>` (8) `<textarea>` (1) `<img>` (1) `<script>` (3) `<style>` (1) `browser` (7) `createPortal` (2) `flushSync` (1) `preload` (1) `createRoot` (9) `hydrateRoot` (1) `renderToPipeableStream` (1) `renderToReadableStream` (1) `renderToString` (1)
- **React Compiler** ناقص: `Configuration` `gating` `logger` `panicThreshold` `Directives` `"use memo"` `"use no memo"`. مذكور من غير شرح: `compilationMode` (1) `target` (19)
- **React DevTools** ناقص: `React Performance tracks`
- **eslint-plugin-react-hooks** ناقص: `Lints`
- **React Server Components** ناقص: `Server Functions`. مذكور من غير شرح: `Server Components` (3) `'use client'` (2) `'use server'` (1)
- **Legacy APIs** ناقص: `createElement` `createRef` `isValidElement` `PureComponent`. مذكور من غير شرح: `Children` (2) `cloneElement` (2) `Component` (12) `forwardRef` (1)

## استخدامات رسمية (Usage): ناقص 259

- **useActionState** ناقص: `Adding state to an Action` `Using multiple Action types` `Using with useOptimistic` `Using with Action props` `Cancelling queued Actions` `Handling errors`
- **useCallback** ناقص: `Updating state from a memoized callback` `Preventing an Effect from firing too often` `Optimizing a custom Hook`
- **useContext** ناقص: `Passing data deeply into the tree` `Specifying a fallback default value` `Overriding context for a part of the tree`
- **useDebugValue** ناقص: `Adding a label to a custom Hook` `Deferring formatting of a debug value`
- **useDeferredValue** ناقص: `Showing stale content while fresh content is loading`
- **useEffect** ناقص: `Controlling a non-React widget` `Removing unnecessary function dependencies` `Reading the latest props and state from an Effect` `Displaying different content on the server and the client`
- **useEffectEvent** ناقص: `Using an event in an Effect` `Using a timer with latest values` `Using an event listener with latest values` `Avoid reconnecting to external systems` `Using Effect Events in custom Hooks`
- **useId** ناقص: `Generating unique IDs for accessibility attributes` `Specifying a shared prefix for all generated IDs` `Using the same ID prefix on the client and the server`
- **useImperativeHandle** ناقص: `Exposing your own imperative methods`
- **useInsertionEffect** ناقص: `Injecting dynamic styles from CSS-in-JS libraries`
- **useMemo** ناقص: `Preventing an Effect from firing too often` `Memoizing a dependency of another Hook`
- **useOptimistic** ناقص: `Adding optimistic state to a component` `Adding optimistic state to Action props` `Updating multiple values together` `Optimistically adding to a list` `Handling multiple action types` `Optimistic delete with error recovery`
- **useReducer** ناقص: `Avoiding recreating the initial state`
- **useRef** ناقص: `Avoiding recreating the ref contents`
- **useState** ناقص: `Storing information from previous renders`
- **useSyncExternalStore** ناقص: `Subscribing to an external store` `Subscribing to a browser API` `Extracting the logic to a custom Hook` `Adding support for server rendering`
- **useTransition** ناقص: `Perform non-blocking updates with Actions` `Exposing action prop from components` `Preventing unwanted loading indicators` `Building a Suspense-enabled router` `Displaying an error to users with an error boundary`
- **<Fragment> (<>)** ناقص: `Assigning multiple elements to a variable` `Grouping elements with text` `Rendering a list of Fragments` `Adding event listeners without a wrapper element` `Managing focus across a group of elements` `Scrolling a group of elements into view` `Observing visibility without a wrapper element` `Caching a global IntersectionObserver`
- **<Profiler>** ناقص: `Measuring different parts of the application`
- **<StrictMode>** ناقص: `Enabling Strict Mode for entire app` `Enabling Strict Mode for a part of the app` `Fixing bugs found by double rendering in development` `Fixing bugs found by re-running ref callbacks in development` `Fixing deprecation warnings enabled by Strict Mode`
- **<Suspense>** ناقص: `Displaying a fallback while content is loading` `Revealing nested content as it loads` `Showing stale content while fresh content is loading` `Preventing already revealed content from hiding` `Indicating that a Transition is happening` `Resetting Suspense boundaries on navigation` `Providing a fallback for server errors and client-only content` `Providing a fallback for browser-only content` `Waiting for a stylesheet to load` `Animating from Suspense content` `Waiting for a font to load` `Waiting for an image to load` `Coordinating fonts, images, and stylesheets`
- **<Activity>** ناقص: `Restoring the state of hidden components` `Restoring the DOM of hidden components` `Pre-rendering content that's likely to become visible` `Speeding up interactions during page load`
- **<ViewTransition>** ناقص: `Animating an element on enter/exit` `Animating enter/exit with Activity` `Animating a shared element` `Animating reorder of items in a list` `Animating from Suspense content` `Opting-out of an animation` `Customizing animations` `Customizing animations with types` `Animating with JavaScript` `Animating transition types with JavaScript` `Building View Transition enabled routers`
- **act** ناقص: `Rendering components in tests` `Dispatching events in tests`
- **addTransitionType** ناقص: `Adding the cause of a transition` `Customize animations using browser view transition types` `Customize animations using View Transition Class` `Customize animations using ViewTransition events`
- **cache** ناقص: `Cache an expensive computation` `Share a snapshot of data` `Preload data`
- **cacheSignal** ناقص: `Cancel in-flight requests` `Ignore errors after React has finished rendering`
- **captureOwnerStack** ناقص: `Enhance a custom error overlay`
- **createContext** ناقص: `Importing and exporting context from a file`
- **memo** ناقص: `Updating a memoized component using state` `Updating a memoized component using a context` `Minimizing props changes` `Specifying a custom comparison function`
- **startTransition** ناقص: `Marking a state update as a non-blocking Transition`
- **use** ناقص: `Reading context with use` `Reading a Promise from context` `Reading a Promise with use` `Caching Promises for Client Components` `Re-fetching data in Client Components` `Preloading data on hover` `Streaming data from server to client` `Displaying an error with an Error Boundary` `Rendering a component only in the browser`
- **useFormStatus** ناقص: `Display a pending state with an onSubmit handler` `Read the form data being submitted`
- **Common (e.g. <div>)** ناقص: `Applying CSS styles` `Dangerously setting the inner HTML` `Handling mouse events` `Handling pointer events` `Handling focus events` `Handling keyboard events`
- **<form>** ناقص: `Handling form submission with an event handler` `Handling form submission with an action prop` `Handling form submission with a Server Function` `Optimistically updating form data` `Handling form submission errors` `Preserving form values after an Action` `Handling multiple submission types`
- **<input>** ناقص: `Displaying inputs of different types` `Providing a label for an input` `Providing an initial value for an input` `Optimizing re-rendering on every keystroke`
- **<option>** ناقص: `Displaying a select box with options`
- **<progress>** ناقص: `Controlling a progress indicator`
- **<select>** ناقص: `Displaying a select box with options` `Providing a label for a select box` `Providing an initially selected option` `Enabling multiple selection` `Reading the select box value when submitting a form` `Controlling a select box with a state variable`
- **<textarea>** ناقص: `Displaying a text area` `Providing a label for a text area` `Providing an initial value for a text area`
- **<img>** ناقص: `Displaying an image` `Controlling image preloading during server rendering` `Waiting for an image during a View Transition`
- **<link>** ناقص: `Linking to related resources` `Linking to a stylesheet` `Controlling stylesheet precedence` `Deduplicated stylesheet rendering` `Annotating specific items within the document with links`
- **<meta>** ناقص: `Annotating the document with metadata` `Annotating specific items within the document with metadata`
- **<script>** ناقص: `Rendering an external script` `Rendering an inline script`
- **<style>** ناقص: `Rendering an inline CSS stylesheet`
- **<title>** ناقص: `Set the document title` `Use variables in the title`
- **browser** ناقص: `Rendering content only in the browser` `Conditionally rendering on the server` `Reporting browser-only rendering on the server` `Aborting pending server rendering for the browser`
- **createPortal** ناقص: `Rendering React components into non-React server markup` `Rendering React components into non-React DOM nodes`
- **flushSync** ناقص: `Flushing updates for third-party integrations`
- **requestFormReset** ناقص: `Requesting a reset in a custom form Action`
- **preconnect** ناقص: `Preconnecting when rendering` `Preconnecting in an event handler`
- **prefetchDNS** ناقص: `Prefetching DNS when rendering` `Prefetching DNS in an event handler`
- **preinit** ناقص: `Preiniting when rendering` `Preiniting in an event handler`
- **preinitModule** ناقص: `Preloading when rendering` `Preloading in an event handler`
- **preload** ناقص: `Preloading when rendering` `Preloading in an event handler`
- **preloadModule** ناقص: `Preloading when rendering` `Preloading in an event handler`
- **createRoot** ناقص: `Rendering a page partially built with React` `Updating a root component` `Error logging in production`
- **hydrateRoot** ناقص: `Hydrating an entire document` `Suppressing unavoidable hydration mismatch errors` `Handling different client and server content` `Updating a hydrated root component` `Error logging in production`
- **renderToPipeableStream** ناقص: `Rendering a React tree as HTML to a Node.js Stream` `Streaming more content as it loads` `Specifying what goes into the shell` `Logging crashes on the server` `Recovering from errors inside the shell` `Recovering from errors outside the shell` `Setting the status code` `Handling different errors in different ways` `Waiting for all content to load for crawlers and static generation` `Aborting server rendering`
- **renderToReadableStream** ناقص: `Rendering a React tree as HTML to a Readable Web Stream` `Streaming more content as it loads` `Specifying what goes into the shell` `Logging crashes on the server` `Recovering from errors inside the shell` `Recovering from errors outside the shell` `Setting the status code` `Handling different errors in different ways` `Waiting for all content to load for crawlers and static generation` `Aborting server rendering`
- **renderToStaticMarkup** ناقص: `Rendering a non-interactive React tree as HTML to a string`
- **resume** ناقص: `Resuming a prerender`
- **prerender** ناقص: `Rendering a React tree to a stream of static HTML` `Rendering a React tree to a string of static HTML` `Waiting for all data to load` `Aborting prerendering`
- **prerenderToNodeStream** ناقص: `Rendering a React tree to a stream of static HTML` `Rendering a React tree to a string of static HTML` `Waiting for all data to load` `Aborting prerendering`
- **compilationMode** ناقص: `Default inference mode` `Incremental adoption with annotation mode`
- **gating** ناقص: `Basic feature flag setup`
- **logger** ناقص: `Basic logging` `Detailed error logging`
- **panicThreshold** ناقص: `Production configuration (recommended)` `Development debugging`
- **target** ناقص: `Targeting React 19 (default)` `Targeting React 17 or 18`
- **"use memo"** ناقص: `Working with different compilation modes`
- **React Performance tracks** ناقص: `Using profiling builds`
- **Server Functions** ناقص: `Creating a Server Function in a Server Component` `Importing a Server Function into a Client Component` `Calling a Server Function from an Action` `Passing a Server Function to the <form> action prop` `Calling a Server Function with useActionState` `Supporting progressive enhancement with useActionState`
- **'use client'** ناقص: `Building with interactivity and state` `Using client APIs` `Using third-party libraries`
- **'use server'** ناقص: `Server Functions in forms` `Calling a Server Function outside of <form>`
- **Children** ناقص: `Transforming children` `Running some code for each child` `Counting children` `Converting children to an array`
- **cloneElement** ناقص: `Overriding props of an element`
- **Component** ناقص: `Defining a class component` `Adding state to a class component` `Adding lifecycle methods to a class component` `Catching rendering errors with an Error Boundary`
- **createElement** ناقص: `Creating an element without JSX`
- **createRef** ناقص: `Declaring a ref in a class component`
- **forwardRef** ناقص: `Exposing a DOM node to the parent component` `Forwarding a ref through multiple components` `Exposing an imperative handle instead of a DOM node`
- **isValidElement** ناقص: `Checking if something is a React element`
- **PureComponent** ناقص: `Skipping unnecessary re-renders for class components`

## مشاكل وتحذيرات رسمية: ناقص 101

- **useActionState** ناقص: `My isPending flag is not updating` `My Action cannot read form data` `My actions are being skipped` `My state doesn't reset` `I'm getting an error: "An async function with useActionState was called outside of a transition."` `I'm getting an error: "Cannot update action state while rendering"`
- **useCallback** ناقص: `Every time my component renders, useCallback returns a different function` `I need to call useCallback for each list item in a loop, but it's not allowed`
- **useContext** ناقص: `My component doesn't see the value from my provider` `I am always getting undefined from my context although the default value is different`
- **useEffect** ناقص: `My Effect runs after every re-render`
- **useEffectEvent** ناقص: `I'm getting an error: "A function wrapped in useEffectEvent can't be called during rendering"` `I'm getting a lint error: "Functions returned from useEffectEvent must not be included in the dependency array"` `I'm getting a lint error: "... is a function created with useEffectEvent, and can only be called from Effects"`
- **useLayoutEffect** ناقص: `I'm getting an error: "useLayoutEffect does nothing on the server"`
- **useMemo** ناقص: `My calculation runs twice on every re-render` `My useMemo call is supposed to return an object, but returns undefined` `Every time my component renders, the calculation in useMemo re-runs` `I need to call useMemo for each list item in a loop, but it's not allowed`
- **useOptimistic** ناقص: `I'm getting an error: "An optimistic state update occurred outside a Transition or Action"` `I'm getting an error: "Cannot update optimistic state while rendering"` `My optimistic updates show stale values` `I don't know if my optimistic update is pending`
- **useReducer** ناقص: `I've dispatched an action, but logging gives me the old state value` `I've dispatched an action, but the screen doesn't update` `A part of my reducer state becomes undefined after dispatching` `My entire reducer state becomes undefined after dispatching` `I'm getting an error: "Too many re-renders"` `My reducer or initializer function runs twice`
- **useState** ناقص: `I've updated the state, but logging gives me the old value` `I'm getting an error: "Too many re-renders"` `My initializer or updater function runs twice` `I'm trying to set state to a function, but it gets called instead`
- **useSyncExternalStore** ناقص: `I'm getting an error: "The result of getSnapshot should be cached"` `My subscribe function gets called after every re-render`
- **useTransition** ناقص: `Updating an input in a Transition doesn't work` `React doesn't treat my state update as a Transition` `React doesn't treat my state update after await as a Transition` `I want to call useTransition from outside a component` `The function I pass to startTransition executes immediately` `My state updates in Transitions are out of order`
- **<Suspense>** ناقص: `How do I prevent the UI from being replaced by a fallback during an update?`
- **<Activity>** ناقص: `My hidden components have unwanted side effects` `My hidden components have Effects that aren't running`
- **<ViewTransition>** ناقص: `My <ViewTransition> is not activating` `I'm getting an error "There are two <ViewTransition name=%s> components with the same name mounted at the same time."`
- **act** ناقص: `I'm getting an error: "The current testing environment is not configured to support act(...)"`
- **cache** ناقص: `My memoized function still runs even though I've called it with the same arguments`
- **captureOwnerStack** ناقص: `The Owner Stack is null` `captureOwnerStack is not available`
- **createContext** ناقص: `I can't find a way to change the context value`
- **lazy** ناقص: `My lazy component's state gets reset unexpectedly`
- **use** ناقص: `I'm getting an error: "Suspense Exception: This is not a real error!"` `I'm getting a warning: "A component was suspended by an uncached promise"`
- **useFormStatus** ناقص: `status.pending is never true`
- **<form>** ناقص: `My form fields are cleared after submission`
- **<input>** ناقص: `My text input doesn't update when I type into it` `My checkbox doesn't update when I click on it` `My input caret jumps to the beginning on every keystroke`
- **<textarea>** ناقص: `My text area doesn't update when I type into it` `My text area caret jumps to the beginning on every keystroke`
- **flushSync** ناقص: `I'm getting an error: "flushSync was called from inside a lifecycle method"`
- **createRoot** ناقص: `I've created a root, but nothing is displayed` `I'm getting an error: "You passed a second argument to root.render"` `I'm getting an error: "Target container is not a DOM element"` `I'm getting an error: "Functions are not valid as a React child."` `My server-rendered HTML gets re-created from scratch`
- **hydrateRoot** ناقص: `I'm getting an error: "You passed a second argument to root.render"`
- **renderToString** ناقص: `When a component suspends, the HTML always contains a fallback`
- **prerender** ناقص: `My stream doesn't start until the entire app is rendered`
- **prerenderToNodeStream** ناقص: `My stream doesn't start until the entire app is rendered`
- **compilationMode** ناقص: `Component not being compiled in infer mode`
- **gating** ناقص: `Feature flag not working` `Import errors`
- **target** ناقص: `Runtime errors about missing compiler runtime` `Runtime package not working` `Checking compiled output`
- **"use memo"** ناقص: `Verifying optimization`
- **"use no memo"** ناقص: `Directive not preventing compilation` `Best practices`
- **exhaustive-deps** ناقص: `Adding a function dependency causes infinite loops` `Running an effect only once`
- **rules-of-hooks** ناقص: `I want to fetch data based on some condition` `I need different state for different scenarios`
- **component-hook-factories** ناقص: `I need dynamic component behavior`
- **config** ناقص: `Configuration not working as expected`
- **error-boundaries** ناقص: `Why is the linter telling me not to wrap use in try/catch?`
- **purity** ناقص: `I need to show the current time`
- **refs** ناقص: `The lint flagged my plain object with .current`
- **set-state-in-render** ناقص: `I want to sync state to a prop`
- **static-components** ناقص: `I need to render different components conditionally`
- **unsupported-syntax** ناقص: `I need to evaluate dynamic code`
- **use-memo** ناقص: `I need to run side effects when dependencies change`
- **Children** ناقص: `I pass a custom component, but the Children methods don't show its render result`
- **forwardRef** ناقص: `My component is wrapped in forwardRef, but the ref to it is always null`
- **Warnings** ناقص: `Invalid ARIA Prop Warning` `Rules of Hooks` `react-dom/test-utils Deprecation Warnings` `react-test-renderer Deprecation Warnings` `Special Props Warning` `Unknown Prop Warning`

## props و methods: ناقص 161

- **<Fragment> (<>)** ناقص: `dispatchEvent` `observeUsing` `getClientRects` `getRootNode` `compareDocumentPosition`. مذكور من غير شرح: `addEventListener` (4) `focus` (13) `scrollIntoView` (2)
- **<Profiler>** ناقص: `startTime` `commitTime`
- **Common (e.g. <div>)** ناقص: `suppressContentEditableWarning` `suppressHydrationWarning` `aria-*` `contentEditable` `data-*` `onAnimationEnd` `onAnimationIteration` `onAnimationStart` `onAuxClick` `onBeforeInput` `onCompositionStart` `onCompositionEnd` `onCompositionUpdate` `onContextMenu` `onCopy` `onCut` `onDoubleClick` `onDrag` `onDragEnd` `onDragEnter` `onDragOver` `onDragStart` `onDrop` `onKeyUp` `onMouseDown` `onMouseLeave` `onMouseMove` `onMouseOut` `onMouseUp` `onPointerCancel` `onPointerDown` `onPointerEnter` `onPointerLeave` `onPointerMove` `onPointerOut` `onPointerUp` `onPaste` `onScroll` `onSelect` `onTouchCancel` `onTouchEnd` `onTouchMove` `onTouchStart` `onTransitionEnd` `onWheel` `tabIndex` `onCancel` `onToggle` `onLoad` `bubbles` `isDefaultPrevented()` `isPropagationStopped()`. مذكور من غير شرح: `dangerouslySetInnerHTML` (2) `ref` (16) `style` (11) `hidden` (5) `is` (29) `onBlur` (4) `onFocus` (1) `onKeyDown` (1) `onMouseEnter` (1) `slot` (1) `onReset` (1) `onClose` (3) `onError` (3) `target` (19) `nativeEvent` (1) `stopPropagation()` (2)
- **<input>** ناقص: `capture` `autoFocus` `onInput` `onInvalid` `onSelect` `readOnly`. مذكور من غير شرح: `checked` (3) `value` (33) `defaultChecked` (1) `disabled` (12) `children` (25) `formAction` (1) `multiple` (1) `type` (47)
- **<select>** ناقص: `autoFocus` `onInput` `onInvalid`. مذكور من غير شرح: `value` (33) `defaultValue` (7) `children` (25) `disabled` (12) `multiple` (1) `onChange` (23)
- **<textarea>** ناقص: `autoFocus` `onInput` `onInvalid` `onSelect` `readOnly`. مذكور من غير شرح: `defaultValue` (7) `children` (25) `disabled` (12)
- **<img>** ناقص: `fetchPriority` `onLoad`. مذكور من غير شرح: `loading` (24) `onError` (3)
- **<link>** ناقص: `precedence` `onLoad`. مذكور من غير شرح: `disabled` (12) `onError` (3) `type` (47)
- **<meta>** ناقص: `httpEquiv`
- **<script>** ناقص: `onLoad`. مذكور من غير شرح: `children` (25) `async` (28) `type` (47) `onError` (3)
- **<style>** ناقص: `precedence`. مذكور من غير شرح: `children` (25) `href` (8)
- **createRoot** ناقص: `onRecoverableError` `identifierPrefix`. مذكور من غير شرح: `onCaughtError` (1) `onUncaughtError` (1)
- **hydrateRoot** ناقص: `onRecoverableError` `identifierPrefix`. مذكور من غير شرح: `onCaughtError` (1) `onUncaughtError` (1) `formState` (2)
- **Component** ناقص: `componentDidMount()` `componentDidUpdate(prevProps, prevState, snapshot?)` `componentWillUnmount()` `getSnapshotBeforeUpdate(prevProps, prevState)` `shouldComponentUpdate(nextProps, nextState, nextContext)` `static contextType` `static defaultProps` `static getDerivedStateFromProps(props, state)`. مذكور من غير شرح: `context` (20) `props` (41) `state` (67) `constructor(props)` (2) `componentDidCatch(error, info)` (1) `forceUpdate(callback?)` (2) `render()` (72) `setState(nextState, callback?)` (16) `static getDerivedStateFromError(error)` (1)
- **<Suspense>** مذكور من غير شرح: `fallback` (5)
- **<Activity>** مذكور من غير شرح: `children` (25) `mode` (16)
- **<form>** مذكور من غير شرح: `action` (7)
- **<option>** مذكور من غير شرح: `disabled` (12) `value` (33)
- **<progress>** مذكور من غير شرح: `value` (33)
- **<title>** مذكور من غير شرح: `children` (25)

## قواعد eslint: ناقص 17

- **eslint-plugin-react-hooks** ناقص: `component-hook-factories` `error-boundaries` `gating` `incompatible-library` `preserve-manual-memoization` `set-state-in-effect` `unsupported-syntax` `use-memo`. مذكور من غير شرح: `exhaustive-deps` (4) `rules-of-hooks` (2) `config` (12) `globals` (6) `immutability` (1) `purity` (1) `refs` (2) `set-state-in-render` (1) `static-components` (1)

## Rules of React: ناقص 3

- **Rules of React** ناقص: `Components and Hooks must be pure` `React calls Components and Hooks` `Rules of Hooks`

## صفحات مسار Learn: ناقص 41

- **Learn › GET STARTED** ناقص: `Quick Start` `Tutorial: Tic-Tac-Toe` `Thinking in React` `Creating a React App` `Build a React App from Scratch` `Add React to an Existing Project` `Editor Setup` `Using TypeScript` `React Developer Tools` `Introduction` `Installation` `Incremental Adoption` `Debugging and Troubleshooting`
- **Learn › LEARN REACT** ناقص: `Your First Component` `Importing and Exporting Components` `Writing Markup with JSX` `JavaScript in JSX with Curly Braces` `Passing Props to a Component` `Conditional Rendering` `Rendering Lists` `Keeping Components Pure` `Your UI as a Tree` `Responding to Events` `State: A Component's Memory` `Render and Commit` `State as a Snapshot` `Queueing a Series of State Updates` `Updating Objects in State` `Updating Arrays in State` `Reacting to Input with State` `Choosing the State Structure` `Preserving and Resetting State` `Extracting State Logic into a Reducer` `Passing Data Deeply with Context` `Manipulating the DOM with Refs` `Synchronizing with Effects` `You Might Not Need an Effect` `Lifecycle of Reactive Effects` `Separating Events from Effects` `Removing Effect Dependencies` `Reusing Logic with Custom Hooks`

## مهارات (أهداف رسمية): ناقص 64

**Learn › Quick Start**

- `out:quick-start/2` How to add markup and styles ← how to write and load the CSS file behind className

**Learn › Editor Setup**

- `out:editor-setup/1` What the most popular editors are
- `out:editor-setup/2` How to format your code automatically

**Learn › Using TypeScript**

- `out:typescript/2` Examples of typing with Hooks ← type inference from the initial value, and typing a useCallback event handler
- `out:typescript/3` Common types from @types/react ← ReactElement vs ReactNode, React.CSSProperties, ChangeEvent/SyntheticEvent and finding an event's type

**Learn › React Developer Tools**

- `out:react-developer-tools/1` How to install React Developer Tools

**Learn › Introduction**

- `out:react-compiler/introduction/3` Incremental adoption strategies ← directory overrides, runtime gating, and the annotation mode config (it is mentioned, not shown)
- `out:react-compiler/introduction/4` Debugging and troubleshooting when things go wrong ← build errors vs runtime issues and the debugging workflow

**Learn › Installation**

- `out:react-compiler/installation/2` Basic configuration for different build tools ← configuration for Babel, React Router, webpack, Expo/Metro, Rspack and Rsbuild

**Learn › Incremental Adoption**

- `out:react-compiler/incremental-adoption/1` Why incremental adoption is recommended
- `out:react-compiler/incremental-adoption/2` Using Babel overrides for directory-based adoption
- `out:react-compiler/incremental-adoption/3` Using the "use memo" directive for opt-in compilation ← one sentence in the lesson's details: needs the compilationMode: 'annotation' config and a component and a hook with 'use memo'
- `out:react-compiler/incremental-adoption/5` Runtime feature flags with gating
- `out:react-compiler/incremental-adoption/6` Monitoring your adoption progress

**Learn › Debugging and Troubleshooting**

- `out:react-compiler/debugging/1` The difference between compiler errors and runtime issues
- `out:react-compiler/debugging/2` Common patterns that break compilation ← code that relies on memoization for correctness (effects and checks on referential equality)
- `out:react-compiler/debugging/3` Step-by-step debugging workflow ← the ordered steps: isolate with 'use no memo', try without manual memo, fix the cause, test, remove the directive, check the badge

**Learn › Importing and Exporting Components**

- `out:importing-and-exporting-components/1` What a root component file is ← the idea of the root component file and that a framework can have one per page
- `out:importing-and-exporting-components/2` How to import and export a component ← named export with its import, and a real two-file example
- `out:importing-and-exporting-components/3` When to use default and named imports and exports ← only the import side (braces or not): when to use each, one default per file, and named exports of your own components
- `out:importing-and-exporting-components/4` How to import and export multiple components from one file
- `out:importing-and-exporting-components/5` How to split components into multiple files

**Learn › Writing Markup with JSX**

- `out:writing-markup-with-jsx/1` Why React mixes markup with rendering logic ← logic decides the markup, so related pieces stay in sync and unrelated ones stay isolated

**Learn › JavaScript in JSX with Curly Braces**

- `out:javascript-in-jsx-with-curly-braces/3` How to call a JavaScript function inside JSX with curly braces ← an example that calls your own function inside the braces, like {formatDate(d)}; other lessons only show a method call such as {total.toFixed(2)}

**Learn › Passing Props to a Component**

- `out:passing-props-to-a-component/5` How props change over time ← a running example where a prop changes every render, and that each render gets a new immutable props object

**Learn › Keeping Components Pure**

- `out:keeping-components-pure/1` What purity is and how it helps you avoid bugs ← what goes wrong without purity, shown with an impure component
- `out:keeping-components-pure/2` How to keep components pure by keeping changes out of the render phase ← an example fixed by moving the change out of render, and local mutation being fine
- `out:keeping-components-pure/3` How to use Strict Mode to find mistakes in your components ← an impure component whose wrong output Strict Mode exposes, and its fix

**Learn › Your UI as a Tree**

- `out:understanding-your-ui-as-a-tree/1` How React "sees" component structures
- `out:understanding-your-ui-as-a-tree/2` What a render tree is and what it is useful for
- `out:understanding-your-ui-as-a-tree/3` What a module dependency tree is and what it is useful for

**Learn › Responding to Events**

- `out:responding-to-events/3` How events propagate and how to stop them ← only the portal case: ordinary bubbling from child to parent handlers, stopPropagation tried, vs preventDefault

**Learn › State: A Component's Memory**

- `out:state-a-components-memory/4` Why state is called local ← that state is private: the parent cannot see or change it, unlike props or module variables

**Learn › Render and Commit**

- `out:render-and-commit/3` The steps involved in displaying a component on screen ← step 1, the trigger (createRoot().render() the first time, a state update later); the table starts from render, and only in an interview lesson

**Learn › Updating Objects in State**

- `out:updating-objects-in-state/3` What immutability is, and how not to break it ← how not to break it is taught; the words mutation and immutable are never defined, nor why numbers and strings are already immutable
- `out:updating-objects-in-state/4` How to make object copying less repetitive with Immer ← Immer outside Redux: installing use-immer and updating a nested object with useImmer

**Learn › Updating Arrays in State**

- `out:updating-arrays-in-state/3` How to make array copying less repetitive with Immer ← Immer for component state (useImmer) with an array example

**Learn › Reacting to Input with State**

- `out:reacting-to-input-with-state/1` How declarative UI programming differs from imperative UI programming ← the comparison is shown, but the two terms imperative and declarative are never named or defined
- `out:reacting-to-input-with-state/2` How to enumerate the different visual states your component can be in ← listing a component's visual states before coding, as a state machine with one status value
- `out:reacting-to-input-with-state/3` How to trigger the changes between the different visual states from code

**Learn › Choosing the State Structure**

- `out:choosing-the-state-structure/1` When to use a single vs multiple state variables
- `out:choosing-the-state-structure/2` What to avoid when organizing state ← contradicting booleans and deeply nested state
- `out:choosing-the-state-structure/3` How to fix common issues with the state structure ← fixing contradictions with a status value and nested state by normalizing

**Learn › Preserving and Resetting State**

- `out:preserving-and-resetting-state/1` When React chooses to preserve or reset the state ← position in the tree as the identity, e.g. two branches returning the same component keep its state
- `out:preserving-and-resetting-state/3` How keys and types affect whether the state is preserved ← keys are shown; the type rule is one table row: needs a run where a changed element type resets the whole subtree's state

**Learn › Extracting State Logic into a Reducer**

- `out:extracting-state-logic-into-a-reducer/2` How to refactor useState to useReducer ← the before/after refactor: from set calls to dispatched actions, then the reducer, then useReducer
- `out:extracting-state-logic-into-a-reducer/4` How to write one well ← one action per user interaction even when several fields change

**Learn › Manipulating the DOM with Refs**

- `out:manipulating-the-dom-with-refs/4` In which cases it's safe to modify the DOM managed by React ← one line warns that React may wipe a manual DOM edit: needs the crash shown, and the safe cases (focus, scroll, measuring, an element React never fills)

**Learn › You Might Not Need an Effect**

- `out:you-might-not-need-an-effect/3` How to reset and adjust component state without Effects ← adjusting only part of the state on a prop change (previous value during render, or store the id)
- `out:you-might-not-need-an-effect/4` How to share logic between event handlers
- `out:you-might-not-need-an-effect/6` How to notify parent components about changes ← the wrong version (onChange from an effect) next to the right one, and why it costs an extra pass

**Learn › Lifecycle of Reactive Effects**

- `out:lifecycle-of-reactive-effects/1` How an Effect's lifecycle is different from a component's lifecycle ← one sentence (think start/stop, not on appear): needs the mount/update/unmount lifecycle next to the effect's own start/stop cycles
- `out:lifecycle-of-reactive-effects/2` How to think about each individual Effect in isolation
- `out:lifecycle-of-reactive-effects/5` What it means for a value to be reactive ← the term reactive value, and why outside constants, set functions and refs are not reactive
- `out:lifecycle-of-reactive-effects/6` What an empty dependency array means ← taught only as run once: it means the effect reads no reactive values
- `out:lifecycle-of-reactive-effects/8` What to do when you disagree with the linter ← the rule behind the recipes: you can't choose dependencies, the list describes the code; and splitting an effect that syncs several independent things

**Learn › Separating Events from Effects**

- `out:separating-events-from-effects/2` Why Effects are reactive, and event handlers are not
- `out:separating-events-from-effects/3` What to do when you want a part of your Effect's code to not be reactive ← a worked, run example: the lessons describe useEffectEvent but never show it in an effect
- `out:separating-events-from-effects/4` What Effect Events are, and how to extract them from your Effects ← how to extract an Effect Event from an effect, and its rules (call only from effects, never pass it)
- `out:separating-events-from-effects/5` How to read the latest props and state from Effects using Effect Events ← a worked example that reads the latest props/state and passes the reactive value as an argument

**Learn › Removing Effect Dependencies**

- `out:removing-effect-dependencies/2` What to do when you want to remove a dependency ← the workflow: change the code first to prove the value isn't needed, then follow the linter; should it be an event handler; split unrelated effects
- `out:removing-effect-dependencies/3` How to read a value from your Effect without "reacting" to it ← a worked, run example: the lessons describe useEffectEvent but never show it in an effect

**Learn › Reusing Logic with Custom Hooks**

- `out:reusing-logic-with-custom-hooks/2` How to reuse logic between components ← the same state and effect duplicated in two components, then extracted into one hook both call
- `out:reusing-logic-with-custom-hooks/4` When and why to extract custom Hooks ← wrap most effects in a named hook to show intent; some duplication is fine; easier migration later


## Deep Dives: ناقص 71

- **Learn › Thinking in React** ناقص: `Props vs State`
- **Learn › Creating a React App** ناقص: `Which features make up the React team’s full-stack architecture vision?`
- **Learn › Build a React App from Scratch** ناقص: `Consider using a framework`
- **Learn › Introduction** ناقص: `What kind of memoization does React Compiler add?`
- **Learn › Your First Component** ناقص: `Components all the way down`
- **Learn › Importing and Exporting Components** ناقص: `Default vs named exports`
- **Learn › Conditional Rendering** ناقص: `Are these two examples fully equivalent?`
- **Learn › Rendering Lists** ناقص: `Displaying several DOM nodes for each list item`
- **Learn › Keeping Components Pure** ناقص: `Detecting impure calculations with StrictMode` `Why does React care about purity?`
- **Learn › Your UI as a Tree** ناقص: `Where are the HTML tags in the render tree?`
- **Learn › Responding to Events** ناقص: `Capture phase events`
- **Learn › Updating Objects in State** ناقص: `Local mutation is fine` `Using a single event handler for multiple fields` `How does Immer work?` `Why is mutating state not recommended in React?`
- **Learn › Reacting to Input with State** ناقص: `Eliminating “impossible” states with a reducer`
- **Learn › Choosing the State Structure** ناقص: `Don't mirror props in state` `Improving memory usage`
- **Learn › Preserving and Resetting State** ناقص: `Preserving state for removed components`
- **Learn › Extracting State Logic into a Reducer** ناقص: `Why are reducers called this way?`
- **Learn › Referencing Values with Refs** ناقص: `How does useRef work inside?`
- **Learn › Manipulating the DOM with Refs** ناقص: `How to manage a list of refs using a ref callback` `Flushing state updates synchronously with flushSync`
- **Learn › Synchronizing with Effects** ناقص: `Why was the ref omitted from the dependency array?` `What are good alternatives to data fetching in Effects?`
- **Learn › Lifecycle of Reactive Effects** ناقص: `Can global or mutable values be dependencies?`
- **Learn › Reusing Logic with Custom Hooks** ناقص: `Should all functions called during rendering start with the use prefix?` `Keep your custom Hooks focused on concrete high-level use cases` `Will React provide any built-in solution for data fetching?`
- **useActionState** ناقص: `Why is it called reducerAction?` `How useActionState queuing works` `How is useActionState different from useReducer?`
- **useCallback** ناقص: `Should you add useCallback everywhere?`
- **useDeferredValue** ناقص: `How does deferring a value work under the hood?` `How is deferring a value different from debouncing and throttling?`
- **useEffect** ناقص: `What are good alternatives to data fetching in Effects?`
- **useEffectEvent** ناقص: `Why are Effect Events not stable?`
- **useId** ناقص: `Why is useId better than an incrementing counter?`
- **useInsertionEffect** ناقص: `How is this better than injecting styles during rendering or useLayoutEffect?`
- **useMemo** ناقص: `Should you add useMemo everywhere?` `Memoizing individual JSX nodes`
- **useOptimistic** ناقص: `How optimistic state works` `Why doesn't this need startTransition?` `Choosing between updaters and reducers`
- **useRef** ناقص: `How to avoid null checks when initializing useRef later`
- **useState** ناقص: `Is using an updater always preferred?`
- **<Fragment> (<>)** ناقص: `How to write a Fragment without the special syntax?` `Which children does a Fragment ref target?`
- **<ViewTransition>** ناقص: `How does <ViewTransition> work?`
- **cache** ناقص: `Caching asynchronous work` `When should I use cache, memo, or useMemo?`
- **captureOwnerStack** ناقص: `Owner Stack vs Component Stack`
- **memo** ناقص: `Should you add memo everywhere?`
- **use** ناقص: `Why are Promises recreated on every render?` `How to implement a promise cache` `Should I resolve a Promise in a Server or Client Component?`
- **Common (e.g. <div>)** ناقص: `How to apply multiple CSS classes conditionally?`
- **<form>** ناقص: `Passing extra data to an Action` `Other ways to control form resets`
- **renderToPipeableStream** ناقص: `Reading CSS and JS asset paths from the build output`
- **renderToReadableStream** ناقص: `Reading CSS and JS asset paths from the build output`
- **prerender** ناقص: `Reading CSS and JS asset paths from the build output`
- **prerenderToNodeStream** ناقص: `Reading CSS and JS asset paths from the build output`
- **incompatible-library** ناقص: `Designing APIs that follow the Rules of React`
- **Components and Hooks must be pure** ناقص: `How to tell if code runs in render`
- **'use client'** ناقص: `How is FancyText both a Server and a Client Component?` `Why is Copyright a Server Component?`
- **Children** ناقص: `Why is the children prop not always an array?`
- **createElement** ناقص: `What is a React element, exactly?`
- **isValidElement** ناقص: `React elements vs React nodes`

## أدلة المكتبات: ناقص 194

- **React Router › api/components** ناقص: `Await` `Form` `Link` `NavLink` `Navigate` `Outlet` `Route` `Routes` `ScrollRestoration`
- **React Router › api/data-routers** ناقص: `RouterProvider` `StaticRouterProvider` `createBrowserRouter` `createHashRouter` `createMemoryRouter` `createStaticHandler` `createStaticRouter`
- **React Router › api/declarative-routers** ناقص: `BrowserRouter` `HashRouter` `MemoryRouter` `Router` `StaticRouter`
- **React Router › api/hooks** ناقص: `useActionData` `useAsyncError` `useAsyncValue` `useBeforeUnload` `useBlocker` `useFetcher` `useFetchers` `useFormAction` `useHref` `useInRouterContext` `useLinkClickHandler` `useLoaderData` `useLocation` `useMatch` `useMatches` `useNavigate` `useNavigation` `useNavigationType` `useOutlet` `useOutletContext` `useParams` `useResolvedPath` `useRevalidator` `useRouteError` `useRouteLoaderData` `useRoutes` `useSearchParams` `useSubmit`
- **React Router › api/utils** ناقص: `RouterContextProvider` `createContext` `createCookie` `createCookieSessionStorage` `createMemorySessionStorage` `createPath` `createRoutesFromElements` `createRoutesStub` `createSearchParams` `data` `generatePath` `isCookie` `isRouteErrorResponse` `isSession` `matchPath` `matchRoutes` `parsePath` `redirect` `redirectDocument` `renderMatches` `replace` `resolvePath`
- **React Router › explanation** ناقص: `Network Concurrency Management` `Form vs. fetcher` `Index Query Param` `Location Object` `Race Conditions` `React Transitions` `Route Matching` `Sessions and Cookies` `State Management`
- **React Router › how-to** ناقص: `Accessibility` `Data Strategy` `Error Boundaries` `Error Reporting` `Using Fetchers` `Form Validation` `Instrumentation` `Middleware` `Navigation Blocking` `Revalidation Optimization` `Status Codes` `Streaming with Suspense` `View Transitions`
- **React Router › start/data** ناقص: `Actions` `Custom Framework` `Data Loading` `Navigating` `Pending UI` `Route Object` `Routing` `Testing`
- **React Router › start** ناقص: `Data Mode` `Declarative Mode` `Picking a Mode`
- **React Router › start/declarative** ناقص: `Installation` `Navigating` `Routing` `URL Values`
- **React Router › start/framework** ناقص: `Testing`
- **TanStack Query** ناقص: `Devtools` `Advanced Server Rendering` `Background Fetching Indicators` `Default Query Function` `Dependent Queries` `Disabling/Pausing Queries` `Does TanStack Query replace Redux, MobX or other global state managers?` `Filters` `Important Defaults` `Infinite Queries` `Initial Query Data` `Invalidations from Mutations` `Mutations` `Network Mode` `Optimistic Updates` `Paginated / Lagged Queries` `Parallel Queries` `Placeholder Query Data` `Polling` `Prefetching & Router Integration` `Queries` `Query Cancellation` `Query Functions` `Query Invalidation` `Query Keys` `Query Options` `Query Retries` `Render Optimizations` `Performance & Request Waterfalls` `Scroll Restoration` `Server Rendering & Hydration` `Suspense` `Testing` `Updates from Mutation Responses` `Window Focus Refetching` `Installation` `TypeScript`
- **Testing Library › dom-testing-library** ناقص: `Accessibility` `Async Methods` `Configuration Options` `Custom Queries` `Debugging` `Firing Events` `Querying Within Elements`
- **Testing Library › guides** ناقص: `eslint-plugin-testing-library` `jest-dom` `Appearance and Disappearance` `Considerations for fireEvent` `Using Fake Timers` `Guiding Principles`
- **Testing Library › queries** ناقص: `About Queries` `ByAltText` `ByDisplayValue` `ByLabelText` `ByPlaceholderText` `ByRole` `ByTestId` `ByText` `ByTitle`
- **Testing Library › react-testing-library** ناقص: `API` `Cheatsheet` `FAQ` `React Testing Library` `Setup`
- **Testing Library › user-event** ناقص: `Clipboard` `Convenience APIs` `Keyboard` `Pointer` `Utility APIs` `Installation` `Introduction` `Options` `Setup`
- **Vite** ناقص: `Static Asset Handling` `Building for Production` `Command Line Interface` `Dependency Pre-Bundling` `Env Variables and Modes` `Features` `Getting Started` `Performance` `Deploying a Static Site` `Troubleshooting` `Using Plugins` `Why Vite`

## caveats و pitfalls ومقالات الإصدارات: ناقص 98

- **react.dev › reference/react** ناقص: `State setter rules: Object.is bail-out, updates after all handlers run, stable identity` `Effects and paint: when an Effect runs before or after the browser paints` `useLayoutEffect cost: it blocks paint, and a state update inside it flushes all remaining Effects` `useMemo and useCallback are not a semantic guarantee: when React drops the cache` `Context caveats: memo does not stop context updates, and duplicate modules break context` `useDeferredValue caveats: stable values only, no fixed delay, does not cut network requests` `useSyncExternalStore caveats: immutable snapshots, blocking updates, do not suspend on store values` `useId must not be used for list keys or cache keys` `Transitions can be interrupted, and errors in standalone startTransition go to reportError` `use: always pass the Promise, never branch on promise.status` `useActionState: display validation errors and keep the submitted values` `Suspense caveats: 300ms reveal batching, no state kept before first mount, layout Effects cleaned when hidden` `Activity limits: pre-rendering fetches only Suspense data, and a hidden text-only child renders nothing` `Error Boundaries: which errors they do not catch` `Fragment ref: removeEventListener, focusLast, blur and unobserveUsing` `FragmentInstance caveats: first-level DOM children only, text nodes, hidden Activity` `ViewTransition triggers: enter, exit, update and share, and which one wins` `ViewTransition props: default, enter, exit, update, share with auto, none, class names and type maps` `ViewTransition events: the instance and types arguments, one event per Transition, and cleanup` `ViewTransition enter and exit work only when it comes before any DOM node` `Respect prefers-reduced-motion with View Transitions` `cache caveats: per request, errors are cached too, one shared function per module`
- **react.dev › blog/2026** ناقص: `React 19.3: independent Transitions no longer hold each other up` `Animating Suspense well: instant fallback, animated reveal, no animation for cached content` `Trusted Types: let CSP block unsafe HTML in React` `Strict Mode runs Effects twice during hydration too (19.3)`
- **react.dev › blog/2024** ناقص: `React 19 Suspense: fallback commits first, siblings are pre-warmed after` `Reading the hydration error diff in React 19` `Hydration and tags added by browser extensions or third-party scripts` `React 19 types: a ref callback must not return a value implicitly` `React 19 types: useRef needs an argument and every ref is mutable` `React 19 types: ReactElement props are unknown` `React 19 types: React.JSX and declaring a custom element` `Upgrade a project to React 19: 18.3 first, then codemods, then types` `APIs removed in React 19 and their replacements` `react-dom APIs removed in React 19: render, hydrate, unmountComponentAtNode, findDOMNode` `How React 19 reports errors: window.reportError and console.error`
- **react.dev › reference/react-dom** ناقص: `Custom elements: attributes versus properties` `Custom elements: listening to custom events with on + event name` `SVG in JSX: camelCase attributes and namespaced names such as xlinkHref` `How React events differ from browser events: root delegation, nativeEvent, onLoad bubbling` `Pointer capture events: onGotPointerCapture and onLostPointerCapture` `Buttons inside a form submit by default: write type="button"` `Form elements that differ from HTML: no selected on option, no children in textarea` `Function actions: method is always POST and a successful action resets the form` `img rules: never pass an empty src, no children` `Metadata hoisting rules: title, meta and link move to head, with exceptions, and only one title` `Stylesheet rules: precedence is required, onLoad turns the behaviour off, the node may stay after unmount` `Async scripts: React moves and de-duplicates a script only with src and async` `Portals: events bubble through the React tree, and focus must be managed` `Preload and preinit options: as, crossOrigin, fetchPriority, imageSrcSet, precedence` `Hydration mismatch: the common causes` `Server render options: bootstrapScripts, bootstrapModules, nonce, identifierPrefix, onHeaders, importMap`
- **react.dev › blog/2025** ناقص: `Node Streams or Web Streams: which server API to choose in Node.js` `Partial Pre-rendering from start to end: prerender, postponed state, resume` `Server-rendered Suspense boundaries are revealed in batches` `React Server Components vulnerabilities: check your version and upgrade` `Never put secrets in Server Function source code` `Create React App is deprecated: move to a framework or a build tool` `ESLint setup: flat config with the recommended preset, and recommended-legacy for old configs` `Compiler-powered lint without the compiler: replace eslint-plugin-react-compiler` `New apps: start with React Compiler on` `React Compiler with existing useMemo and useCallback: keep, remove or write new` `Upgrade React Compiler safely: pin an exact version and test end to end`
- **react.dev › reference/rsc** ناقص: `Server Components without a server: render at build time` `Server Components with a server: read the data layer directly` `Render a context provider directly from a Server Component` `Add interactivity by composing Client Components inside Server Components` `Async components: await on the server, pass a Promise and use it on the client` `Server Function limits: async only, for mutations not data fetching, module-level to import on the client`
- **react.dev › learn/typescript** ناقص: `TypeScript setup for React: @types packages, lib dom, jsx option, .tsx files` `Typing useState with unions and discriminated unions` `Typing useReducer: state and action types` `Typing context: a null default and a hook that throws` `Typing useMemo and useCallback, and event-handler types` `Typing DOM events when the handler is a separate function` `Typing children: ReactNode or ReactElement, and what cannot be typed` `Typing style props with React.CSSProperties`
- **react.dev › errors** ناقص: `Minified production errors: decode them on react.dev/errors`
- **react.dev › community/versioning-policy** ناقص: `React versioning: semver, release channels and what counts as breaking`
- **react.dev › reference/eslint-plugin-react-hooks** ناقص: `eslint-plugin-react-hooks options: check your own Effect hooks`
- **react.dev › reference/dev-tools** ناقص: `Performance tracks: Scheduler lanes, render phases and cascading updates` `Performance tracks: component durations and changed props`
- **react.dev › learn/you-might-not-need-an-effect** ناقص: `No Effect needed: chains of computations` `No Effect needed: initializing the application once` `No Effect needed: passing data to the parent`
- **react.dev › learn/synchronizing-with-effects** ناقص: `Do not use a ref to stop an Effect from running twice` `Actions such as a purchase do not belong in an Effect`
- **react.dev › learn/updating-arrays-in-state** ناقص: `Arrays in state: inserting, sorting and reversing without mutation`
- **TanStack Query** ناقص: `TanStack Query ESLint plugin: setup and recommended config` `Query lint: every variable the query function uses must be in the key` `Query lint: keep one stable QueryClient` `Query lint: do not put the whole query result in a dependency array` `Query lint: do not rest-destructure a query result` `Persist the query cache: PersistQueryClientProvider, maxAge and cache busting` `Storage persister for the query cache`
- **Testing Library** ناقص: `Test components that read context` `Test a modal rendered in a portal`

## مستبعد أوتوماتيك (من حالة المرجع)

- **صفحة فهرس: بنودها متقسمة في المنهج بند بند.** (13): `Overview` `Hooks` `Components` `APIs` `Hooks` `Components` `APIs` `Client APIs` `Server APIs` `Static APIs` `Overview` `Directives` `Legacy React APIs`
- **تجريبي (experimental) في وثائق React: مش في النسخة المستقرة.** (5): `Prevent user data from unintentionally reaching the client` `experimental_taintObjectReference` `Prevent a token from being passed to Client Components` `experimental_taintUniqueValue` `React DevTools for agents`
- **نفس صفة HTML من غير فرق في React: متغطية في كورس HTML.** (90): `accessKey` `autoCapitalize` `dir` `draggable` `enterKeyHint` `inputMode` `itemProp` `lang` `spellCheck` `title` `translate` `method` `accept` `alt` `autoComplete` `dirname` `form` `formEnctype` `formMethod` `formNoValidate` `formTarget` `height` `list` `max` `maxLength` `min` `minLength` `name` `pattern` `placeholder` `required` `size` `src` `step` `width` `label` `max` `autoComplete` `form` `name` `required` `size` `autoComplete` `cols` `form` `maxLength` `minLength` `name` `placeholder` `required` `rows` `wrap` `alt` `crossOrigin` `decoding` `height` `referrerPolicy` `sizes` `src` `srcSet` `useMap` `width` `rel` `media` `title` `as` `imageSrcSet` `imageSizes` `sizes` `href` `fetchPriority` `hrefLang` `integrity` `blocking` `name` `charset` `itemProp` `content` `src` `fetchPriority` `integrity` `noModule` `nonce` `referrerPolicy` `blocking` `defer` `media` `nonce` `title` `blocking`
- **مهجور في وثائق React: البديل onKeyDown أو onBeforeInput.** (1): `onKeyPress`
- **حدث صوت وفيديو باسم الحدث في المتصفح زي ما هو: القاعدة بتتشرح في onX، والأسماء في كورس JavaScript.** (23): `onAbort` `onCanPlay` `onCanPlayThrough` `onDurationChange` `onEmptied` `onEncrypted` `onEnded` `onLoadedData` `onLoadedMetadata` `onLoadStart` `onPause` `onPlay` `onPlaying` `onProgress` `onRateChange` `onResize` `onSeeked` `onSeeking` `onStalled` `onSuspend` `onTimeUpdate` `onVolumeChange` `onWaiting`
- **نفس خاصية الـ event في المتصفح: متغطية في كورس JavaScript (الأحداث).** (56): `cancelable` `defaultPrevented` `eventPhase` `isTrusted` `timeStamp` `isPersistent()` `animationName` `elapsedTime` `pseudoElement` `clipboardData` `data` `dataTransfer` `altKey` `button` `buttons` `ctrlKey` `clientX` `clientY` `getModifierState(key)` `metaKey` `movementX` `movementY` `pageX` `pageY` `relatedTarget` `screenX` `screenY` `shiftKey` `detail` `view` `charCode` `code` `key` `keyCode` `locale` `location` `repeat` `which` `height` `isPrimary` `pointerId` `pointerType` `pressure` `tangentialPressure` `tiltX` `tiltY` `twist` `width` `changedTouches` `touches` `targetTouches` `propertyName` `deltaMode` `deltaX` `deltaY` `deltaZ`
- **الوثائق بتقول إنها مش مستخدمة مع React DOM، بتاعة React Native بس.** (1): `persist()`
- **قسم روابط «اقرا كمان» بس، مفيهوش حاجة تتشرح.** (7): `Further reading` `Further reading` `Further reading` `Further reading` `See also` `See also` `Further learning locations`
- **للمشاريع المكتوبة بـ Flow بس، والكورس بـ TypeScript.** (1): `Using Flow syntax mode`
- **للي بينشر مكتبة على npm، مش للي بيبني تطبيق.** (5): `Library doesn't work with older React versions` `Compilation conflicts with other Babel plugins` `Runtime module not found` `Compiling Libraries` `Using the compiler on your React library`
- **مهجور: بيتذكر في جملة مع البديل.** (6): `componentWillMount()` `componentWillReceiveProps(nextProps)` `componentWillUpdate(nextProps, nextState)` `UNSAFE_componentWillMount()` `UNSAFE_componentWillReceiveProps(nextProps, nextContext)` `UNSAFE_componentWillUpdate(nextProps, nextState)`
- **صفحة فهرس لصفحات التسطيب.** (1): `Installation`
- **صفحة فهرس.** (10): `Setup` `React Compiler` `Components` `Data Routers` `Declarative Routers` `Hooks` `Utils` `Explanations` `How-Tos` `Getting Started`
- **ملخص فصل: كل قسم فيه صفحة لوحدها في المنهج.** (4): `Describing the UI` `Adding Interactivity` `Managing State` `Escape Hatches`
- **تجريبي.** (2): `Protecting against leaks in data fetching` `Using server-only and taintUniqueValue to prevent leaking secrets`
- **لـ Framework mode بس.** (26): `Links` `Meta` `PrefetchPageLinks` `Scripts` `useRouteDiscovery` `href` `Backend For Frontend` `Automatic Code Splitting` `Hot Module Replacement` `Lazy Route Discovery` `Progressive Enhancement` `Styling` `Type Safety` `Client Data` `Custom Fetch` `File Route Conventions` `File Uploads` `HTTP Headers` `Meta Tags and SEO` `Pre-Rendering` `Presets` `Route Discovery` `Route Module Type Safety` `Server Bundles` `Single Page App (SPA)` `Using handle`
- **لسه experimental في وثائق React Router وممكن يتغيّر في أي نسخة صغيرة.** (6): `preloadRoutePattern` `HistoryRouter` `usePrompt` `useRoute` `useRouterState` `React Server Components`
- **مهجور في وثائق React Router: البديل ViewTransition من React نفسها.** (1): `useViewTransitionState`
- **صفحة متولدة لنوع TypeScript بس، والدالة نفسها ليها صفحتها في المنهج (isCookie و isSession).** (2): `IsCookieFunction` `IsSessionFunction`
- **بيشرح clientLoader و HydrateFallback في Framework mode بس.** (1): `Hydration`
- **صفحة فاضية أو روابط لملفات Framework mode بس، مفيهاش محتوى يتشرح.** (3): `Server vs. Client Code Execution` `Special Files` `Using Search Params`
- **محتاج سيرفر بيعمل render للصفحات (أو بيستقبل webhooks)، وده دور كورس Next و Node مش تطبيق React في المتصفح.** (2): `Resource Routes` `Webhooks`
- **بيشرح CSP nonce لـ Framework mode و RSC بس، ومفيهوش حاجة لتطبيق Data mode في المتصفح.** (1): `Security`
- **Framework mode: إطار كامل (SSR وملفات routes) بديل لـ Next، وكورس Next بيغطي الدور ده.** (10): `Actions` `Data Loading` `Deploying` `Framework Mode` `Installation` `Navigating` `Pending UI` `Rendering Strategies` `Route Module` `Routing`
- **جدول مقارنة بمكتبات تانية بيتغيّر كل نسخة.** (1): `Comparison | React Query vs SWR vs Apollo vs RTK Query vs React Router`
- **محتاج GraphQL: مكانه كورس APIs.** (1): `GraphQL`
- **ترقية من نسخة قديمة.** (4): `Migrating to React Query 3` `Migrating to React Query 4` `Migrating to TanStack Query v5` `Migration from v7`
- **مكانه كورس React Native.** (1): `React Native`
- **ترقية من أداة أو نسخة قديمة.** (2): `Migrate from Enzyme` `user-event v13`
- **لكاتب plugins أو أطر، مش لمستخدم Vite.** (8): `Environment API for Frameworks` `Using Environment Instances` `Environment API for Plugins` `Environment API for Runtimes` `Environment API` `HMR API` `JavaScript API` `Plugin API`
- **تركيب Vite جوه سيرفر قوالب (Rails و Laravel).** (1): `Backend Integration`
- **رأي فريق Vite في التصميم، مش مهارة.** (1): `Project Philosophy`
- **بناء SSR بإيدك من غير إطار: كورس Next بيغطي الدور ده.** (1): `Server-Side Rendering (SSR)`

✓ = مستبعد من المنهج بس مشروح في الكورس برضه.

