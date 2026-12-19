# RTube: from HTML + CSS + JS to React

> **Lesson goal:** students already built RTube in plain HTML, CSS and JS (`ISTS_RTube`).
> This guide walks through **the same application** rebuilt in React (`RTube_React`), file by file,
> and explains every difference.
>
> Teach `ISTS_RTube/docs/why-react.md` first (the problems). This guide shows the solutions in real code.

---

## 0. Run both projects side by side

| | Plain version (`ISTS_RTube`) | React version (`RTube_React`) |
|---|---|---|
| How to run | Open `index.html` (or Live Server) | `npm install` then `npm run dev` → http://localhost:5173 |
| Needs Node.js? | No | Yes (Vite dev server + build) |
| Build for production | Nothing to build, copy the files | `npm run build` creates `dist/` |

Show both on the projector. **They look the same**, because the React app reuses the same
`style.css`. Only the code behind them changed.

---

## 1. The folder structure: before and after

```
ISTS_RTube (plain)                     RTube_React (React + Vite)
───────────────────────────────        ──────────────────────────────────────────────
index.html                             index.html            ← only ONE html file, an empty <div id="root">
table-videos.html                      src/main.jsx          ← starts React, imports the CSS
watch.html                             src/App.jsx           ← routes + shared state
channel.html                           src/config.js         ← SITE_NAME = "RTube" (once)
upload.html                            src/data/videos.js    ← ALL video facts (once)
(analytics.html: missing!)             src/data/channel.js   ← channel facts
css/style.css                          src/styles/style.css  ← SAME file, 1 selector changed
js/app.js                              src/styles/react-additions.css  ← styles for new forms
images/, videos/                       public/images, public/videos    ← same files
                                       src/context/          ← ThemeProvider (dark mode)
                                       src/components/       ← Header, Sidebar, Footer, VideoCard,
                                                               LikeButton, ShareButton,
                                                               SubscribeButton, Comments, Layout
                                       src/pages/            ← HomePage, TablePage, WatchPage,
                                                               ChannelPage, UploadPage,
                                                               StudioPage, NotFoundPage
```

**Key idea:** in the plain version you split the site **by page** (one HTML file per page).
In React you split it **by piece of UI** (one component per reusable piece), and pages are built
by putting the pieces together.

---

## 2. How a React app starts (compare with opening `index.html`)

**Plain:** the browser downloads `index.html`, which already contains all the content.
Clicking a link downloads a **different** HTML file.

**React:** three small files start everything:

```html
<!-- index.html: the ONLY html file -->
<div id="root"></div>
<script type="module" src="/src/main.jsx"></script>
```

```jsx
// src/main.jsx
import "./styles/style.css";
import App from "./App.jsx";
createRoot(document.getElementById("root")).render(<App />);
```

```jsx
// src/App.jsx: chooses which page to draw for the current address
<Route path="/" element={<HomePage videos={videos} />} />
<Route path="/watch/:videoId" element={<WatchPage ... />} />
```

React draws every "page" inside `<div id="root">`. Changing the page does **not** download a
new HTML file. React just draws a different component. This is a **Single Page Application (SPA)**.

> Demo: open DevTools → Network, click between pages in both projects.
> Plain: a new `.html` + `style.css` + `app.js` request every time. React: nothing (or a tiny request).

---

## 3. JSX: HTML inside JavaScript

Components return **JSX**. It looks like HTML, but there are some differences students hit on day one:

| HTML | JSX | Why |
|---|---|---|
| `class="btn"` | `className="btn"` | `class` is a reserved word in JS |
| `onclick="likeVideo()"` | `onClick={toggle}` | camelCase, and you pass the **function**, not a string |
| `<img src="a.jpg">` | `<img src="a.jpg" />` | every tag must be closed |
| `<label for="x">` | `<label htmlFor="x">` | `for` is reserved in JS |
| `allowfullscreen`, `referrerpolicy` | `allowFullScreen`, `referrerPolicy` | camelCase attributes |
| `<!-- comment -->` | `{/* comment */}` | it is JavaScript |
| text `1.2M views` typed in | `{video.views} views` | `{ }` = "run JavaScript here" |
| two root tags side by side | wrap in `<> ... </>` | a component returns ONE thing (a Fragment is fine) |
| `style="color:red"` | `style={{ color: "red" }}` | style is a JS object |

---

## 4. Side-by-side: every feature of RTube

### 4.1 The header: copy-paste → component

**Plain:** this block is pasted into 5 HTML files. It has already drifted: the theme button is missing in
`upload.html` and `table-videos.html`, every page says *eTube* while `app.js` says *RTube*, and
"Studio" links to `analytics.html`, which does not exist.

```html
<header>
  <a href="index.html"><img src="images/logo.png" alt="eTube logo" width="40"></a>
  <h1>eTube</h1>
  <nav> <a href="index.html">Home</a> | ... | <a href="analytics.html">Studio</a> </nav>
  <button id="themeBtn" class="theme-btn" onclick="toggleTheme()">🌙 Dark</button>
</header>
```

**React:** `src/components/Header.jsx` is written **once**. `Layout.jsx` puts it on every page.

```jsx
const navLinks = [ { to: "/", label: "Home" }, ..., { to: "/studio", label: "Studio" } ];

export default function Header() {
  return (
    <header>
      <Link to="/"><img src="/images/logo.png" alt={`${SITE_NAME} logo`} width="40" /></Link>
      <h1>{SITE_NAME}</h1>
      <nav>{navLinks.map(link => <NavLink to={link.to}>{link.label}</NavLink>)}</nav>
      <ThemeButton />
    </header>
  );
}
```

Differences to point out:
- `<a href="x.html">` → `<Link to="/x">`: changes the page **without a reload**.
- `NavLink` adds `class="active"` to the current page's link automatically (the underline in the menu).
- The menu is **data** (`navLinks` array) + `.map()`. Adding a page = adding one object.
- Rename the brand: change `SITE_NAME` in `src/config.js`, and it changes everywhere.

### 4.2 Video data: typed in HTML → one JavaScript array

**Plain:** "HTML in 10 Minutes · 1.2M views" is typed in `index.html`, `table-videos.html` and `watch.html`.

**React:** `src/data/videos.js` is the **single source of truth**:

```js
export const initialVideos = [
  { id: "html-basics", title: "HTML in 10 Minutes", views: "1.2M", duration: "10:24",
    thumb: "/images/thumbs/html-basics.jpg", likes: 9800, comments: [ ... ], ... },
  { id: "css-flexbox", ... },
];
```

### 4.3 Video cards: 15 copies in 3 designs → one `VideoCard` + props

**Plain:** 60+ lines of repeated `<div class="video-card">` blocks, in three slightly different designs.

**React:** `src/components/VideoCard.jsx`. One component; **props** pass data in, like function parameters:

```jsx
export default function VideoCard({ video, layout = "grid" }) { ... }

// Home page: all cards from ONE line
{videos.map(video => <VideoCard key={video.id} video={video} layout="grid" />)}

// Table page: same component, different layout
<VideoCard video={video} layout="table" />

// Watch page "Up next": same component again
<VideoCard video={v} layout="compact" />
```

Teach:
- **Props** = inputs of a component. `VideoCard({ video })` is destructuring, which students know from JS.
- **`.map()`** turns an array of data into an array of UI.
- **`key`** helps React tell list items apart when the list changes. Use a stable id, not a random number.
- **Conditional rendering:** `{video.isNew && <span className="badge-new">NEW</span>}`
  The NEW badge was typed by hand on one card. Now it appears for any video with `isNew: true`.

### 4.4 Table page: hand-made `<tr>` rows → calculated rows

**Plain:** 3 cards per `<tr>` typed by hand. A 7th video means writing a new `<tr>`.

**React:** `TablePage.jsx` splits the array into rows of 3 with a small `chunk()` function and
maps rows → `<tr>`, cards → `<td>`. Upload a 7th video and a third row appears by itself.

### 4.5 Watch page: one hard-coded page → one template for every video

**Plain:** every thumbnail links to `watch.html`, which always shows *HTML in 10 Minutes*.

**React:** one route with a **URL parameter**:

```jsx
// App.jsx
<Route path="/watch/:videoId" element={<WatchPage ... />} />

// WatchPage.jsx
const { videoId } = useParams();                    // "css-flexbox"
const video = videos.find(v => v.id === videoId);   // plain JS find()
if (!video) return <NotFoundPage />;                // /watch/nope → friendly 404
```

Everything on the page (title, views, likes, chapters, tags, comments, "Up next") comes from that
one `video` object. "Up next" is calculated: `videos.filter(v => v.id !== video.id)`.

> Demo: open `/watch/html-basics`, then `/watch/dsa-arrays`. Same component, different data.

### 4.6 Like button: manual DOM updates → state

**Plain (`js/app.js`):**

```js
let likes = 9800;  let liked = false;                       // globals; 9800 also typed in watch.html
function likeVideo() {
  if (liked === false) { likes = likes + 1; liked = true; } else { likes = likes - 1; liked = false; }
  document.getElementById("likeCount").innerText = likes;          // step 1: update number
  document.getElementById("likeBtn").classList.toggle("active");   // step 2: update colour
}
```

**React (`LikeButton.jsx`):**

```jsx
export default function LikeButton({ initialLikes }) {
  const [likes, setLikes] = useState(initialLikes);
  const [liked, setLiked] = useState(false);

  function toggle() {
    setLikes(liked ? likes - 1 : likes + 1);
    setLiked(!liked);
  }

  return (
    <button className={liked ? "btn active" : "btn"} onClick={toggle}>
      👍 {likes}
    </button>
  );
}
```

| Plain JS (imperative) | React (declarative) |
|---|---|
| *You* tell the browser **how** to change the page, step by step | You describe **what** the page looks like for the current state |
| `getElementById`, `innerText`, `classList` | none of these. React updates the DOM |
| Forget a step → the UI lies | Number and colour come from the same state, so they always agree |
| A wrong id → `null` → crash at runtime | No ids needed |

> **Key sentence:** *Plain JS: UI = whatever you remembered to update. React: UI = f(state).*

`useState` rules for students:
1. `const [value, setValue] = useState(start)`: value + a function to change it.
2. **Never** do `likes = likes + 1` on state. Always call `setLikes(...)`. That call tells React to re-draw.
3. Call hooks at the top of the component, never inside `if` or loops.

In `WatchPage` we write `<LikeButton key={video.id} ... />`. Changing the `key` gives a **fresh**
button for each video, so CSS Flexbox doesn't start with HTML's like count.

### 4.7 Subscribe: global variable → lifted state shared by two pages

**Plain:** `let subscribed = false` is global; `toggleSubscribe()` updates the variable + `innerText` +
`classList`. Go to Home and back → "Subscribe" again (state lost on page load). "250K subscribers"
never changes.

**React:**
- The state lives in **`App.jsx`**: `const [subscribed, setSubscribed] = useState(false)`.
- It is passed **down** as props to `ChannelPage` and `WatchPage`, which pass it to `SubscribeButton`.
- The button calls `onToggle()`, a function passed down from App, to change it (**changes flow up**).

This is called **lifting state up**: when two components need the same data, move it to their
common parent. Result: subscribe on the Watch page → the Channel page also shows "Subscribed ✓", and
the count becomes `2,50,001`, calculated as `channel.subscribers + (subscribed ? 1 : 0)`.

> **One-way data flow:** data goes down through props, and events go up through callback functions.
> When a value is wrong, ask: *who owns this state?* There is only one place to look.

### 4.8 Dark mode: lost on every page → Context + useEffect

**Plain:** `toggleTheme()` adds `dark` to `<body>`. Click any link → new page → light again.

**React:** `src/context/ThemeProvider.jsx`

```jsx
const [dark, setDark] = useState(() => localStorage.getItem("theme") === "dark");

useEffect(() => {
  document.body.classList.toggle("dark", dark);     // style.css still uses body.dark
  localStorage.setItem("theme", dark ? "dark" : "light");
}, [dark]);
```

- **Context** shares a value with any component without passing props through every level.
  `ThemeButton` reads it with `const { dark, toggleTheme } = useTheme()`.
- **`useEffect`** = "after drawing, also do this side job" (touch `<body>`, save to localStorage).
  The `[dark]` array means: run again only when `dark` changes.
- The theme survives navigation (the app never reloads) **and** a refresh (localStorage).

### 4.9 Personalise: two `prompt()` pop-ups → a form with state

**Plain:** `prompt("What is your name?")`, then `prompt("Your branch?")`, then
`getElementById("greeting").innerText = ...`. Blocking pop-ups, and a manual DOM write.

**React (`HomePage.jsx`):** a small inline form. The greeting is **calculated** from state:

```jsx
const greeting = savedName ? `Hi ${savedName}! Videos picked for ${savedBranch} students`
                           : "Learn. Code. Get placed.";
```

> Discussion point: this state lives **inside** HomePage, so it resets when you leave Home.
> Dark mode and subscribe live **above** the pages, so they survive. *Where you put state decides how
> long it lives.* (See exercise 2.)

### 4.10 Share: fake `alert()` → real clipboard + temporary state

`ShareButton.jsx` copies the **current** URL with `navigator.clipboard.writeText(...)` and shows
"✓ Copied!" for 2 seconds (`setTimeout(() => setCopied(false), 2000)`). No pop-up, and it works for every video.

### 4.11 Comments: "Comments (3)" typed by hand → a list + a controlled input

`Comments.jsx`:
- Heading: `Comments ({comments.length})`. It can never be wrong.
- **Controlled input:** `value={text}` + `onChange={e => setText(e.target.value)}`. The textbox's
  value lives in state.
- `event.preventDefault()` stops the form from reloading the page (students know this from JS forms).
- The new comment is added in `App.jsx` **immutably**:

```jsx
setVideos(videos.map(v => v.id === videoId ? { ...v, comments: [comment, ...v.comments] } : v));
```

> Why not `video.comments.push(comment)`? React compares the old and new object. If you change the
> **same** array in place, React thinks nothing changed and does not re-draw. Always create **new**
> arrays/objects with `...spread`, `map`, `filter`.

**Security demo:** type `<img src=x onerror=alert(1)>` as a comment. React shows it as **text**.
In plain JS, `innerHTML = comment` would **run** it (an XSS attack). JSX `{ }` escapes text automatically.

### 4.12 Upload: "Coming soon" → a working form (the warm-up activity, solved)

Remember the `why-react.md` warm-up: *"Add the video **React in 20 Minutes**"* = 6+ edits in 5 files.

In the React app: go to **Upload**, type `React in 20 Minutes` and `15:40`, click Upload. You land on
`/watch/react-in-20-minutes`, and **without editing any file**:

- Home grid shows 7 cards (with a NEW badge)
- Table page grows a 3rd row
- Channel says "7 videos"
- Studio totals include it
- It appears in "Up next"

Choose **Private** instead and the video is listed only in Studio: `App.jsx` calculates
`publicVideos` with `.filter()` and passes that to the public pages. (This only hides it from the
lists. Real privacy needs a login and a server.)

All because every page **reads** from the same `videos` state, and `addVideo` creates a new array:
`setVideos([newVideo, ...videos])`.

`UploadPage.jsx` also shows: one `handleChange` for every input using the input's `name`
(`setForm({ ...form, [name]: value })`), validation messages with conditional rendering, radio
buttons, `<select>`, and `useNavigate()` to redirect after submit.

> Honest limit: the new video is kept **in memory**. Refresh and it's gone. Keeping it needs a
> server/database (`fetch()` + a backend). That is the next module.

### 4.13 Studio: broken link → a page calculated from data

`analytics.html` never existed, although `style.css` already had `table.analytics` styles.
`StudioPage.jsx` builds the table with `.map()` and totals with `.reduce()`:

```jsx
const totalLikes = videos.reduce((sum, v) => sum + v.likes, 0);
```

### 4.14 Anchors (`#trending`, `#comments`, `#about`)

In a multi-page site the browser jumps to `#comments` because it loads a new page. In an SPA no page
loads, so `ScrollToHash.jsx` does it with `useLocation()` + `useEffect`. It is a small example of
something an SPA must do **by hand** that plain HTML gave for free. (Good honesty point: React has costs.)

### 4.15 CSS: almost unchanged

`src/styles/style.css` is the **same file** copied from the plain project. One change:

```css
/* before */ body.home main, body.home footer { margin-left: 200px; }
/* after  */ .home main,     .home footer     { margin-left: 200px; }
```

`<body class="home">` was set on `index.html` only. In React there is one `<body>`, so `Layout.jsx`
puts `class="home"` on a wrapper `<div>` when the address is `/`.
Everything else (`.video-card`, `.btn.active`, `body.dark`, media queries) works as before.
New styles for forms live in `react-additions.css`.

> **Message for students:** everything you learned is still used. HTML → JSX, CSS → the same CSS,
> JS (variables, functions, arrays, `map`, `filter`, `find`, `reduce`, objects, spread, events) → used in
> every component. React is JavaScript plus a new way to organise it.

---

## 5. Summary: what changed and why (one slide)

| Concept | Plain HTML/CSS/JS RTube | React RTube | Where to look |
|---|---|---|---|
| Pages | 5 `.html` files, full reload on each click | 1 `index.html`, routes, no reload | `App.jsx` |
| Shared header | copy-pasted ×5, already drifted | `<Header />` once | `components/Header.jsx`, `Layout.jsx` |
| Data | typed inside HTML, ×3 | one array | `data/videos.js` |
| Repeated UI | 15 hand-written cards | `VideoCard` + props + `.map()` | `components/VideoCard.jsx` |
| Watch page | 1 hard-coded video | `/watch/:videoId` + `useParams` | `pages/WatchPage.jsx` |
| Updating the screen | `getElementById` + `innerText` + `classList` | `useState`, UI = f(state) | `components/LikeButton.jsx` |
| Shared state | globals, lost on every page load | lifted to `App`, passed as props | `App.jsx`, `SubscribeButton.jsx` |
| Global settings | lost on navigation | Context + `useEffect` + localStorage | `context/ThemeProvider.jsx` |
| Events | `onclick="fn()"` string, global functions | `onClick={fn}`, functions in scope | every component |
| Forms | `prompt()`, `alert()`, `confirm()` | controlled inputs | `UploadPage.jsx`, `Comments.jsx` |
| Counts | "6 videos", "Comments (3)" typed | `videos.length`, `comments.length` | `ChannelPage.jsx` |
| Security | `innerHTML` = XSS risk | JSX escapes text | try a `<img onerror>` comment |
| Variables | global (`let likes` on every page) | local to each component / module | each file `import`s what it needs |
| Tooling | none | Vite: hot reload, build, ESLint | `npm run dev`, `npm run lint` |

---

## 6. Suggested class flow (2 × 90 min)

**Session 1: structure and components**
1. (10 min) Run both apps side by side; Network tab demo (reload vs no reload).
2. (15 min) Folder structure (§1), how React starts (§2), JSX rules (§3).
3. (25 min) Header (§4.1), data (§4.2), VideoCard + map + props (§4.3, §4.4).
4. (25 min) Router: WatchPage with `useParams` (§4.5). Students open `/watch/<id>` for each video.
5. (15 min) Live coding: add a 7th video in `videos.js` and watch it appear on every page.

**Session 2: state and interaction**
1. (20 min) LikeButton: imperative vs declarative (§4.6). Draw "UI = f(state)" on the board.
2. (20 min) Subscribe + lifting state up (§4.7); dark mode + Context + useEffect (§4.8).
3. (25 min) Forms: Comments + Upload (§4.11, §4.12). Do the warm-up activity live.
4. (10 min) XSS demo (§4.11) and CSS reuse (§4.15).
5. (15 min) Exercises.

---

## 7. Exercises for students

1. **Add a video** in `src/data/videos.js` (copy one object, change the values). Check Home, Table,
   Channel, Studio and Up next. How many files did you edit? Compare with the plain version.
2. **Move the "Personalise" state** from `HomePage` up to `App` so the greeting survives navigation.
3. **Search box:** add an `<input>` on Home; show only videos whose title includes the text
   (`videos.filter(v => v.title.toLowerCase().includes(search.toLowerCase()))`).
4. **Category filter:** add a `category` field to each video and make the category chips clickable.
5. **Remember likes:** move the like count into the `videos` state in `App` (like comments), so
   liking survives navigation.
6. **Save uploads:** store `videos` in `localStorage` with a `useEffect`, so uploads survive a refresh.
7. **Delete a comment:** add a ✕ button that removes one comment using `.filter()`.

---

## 8. Quick-check questions

1. Why does the React app need only **one** HTML file?
2. What is the difference between `<a href="/channel">` and `<Link to="/channel">`?
3. What are **props**? Where does `VideoCard` get its `video` from?
4. Why must we call `setLikes(...)` instead of writing `likes = likes + 1`?
5. Why is `subscribed` stored in `App.jsx` and not inside `SubscribeButton`?
6. What does the `[dark]` at the end of `useEffect(..., [dark])` mean?
7. Why do we write `setVideos([newVideo, ...videos])` instead of `videos.push(newVideo)`?
8. Show how React protects against `<img src=x onerror=alert(1)>` in a comment.
9. Name one thing that plain HTML gave us for free but the SPA had to do by hand. (*Hint: `#comments`.*)
