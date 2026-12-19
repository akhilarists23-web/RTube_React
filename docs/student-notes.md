# RTube in React: simple notes for students

You already built RTube with HTML, CSS and JavaScript. This is the **same website**, built with React.
These notes explain it in everyday language. No React knowledge needed.

## 1. Why change something that already works?

Imagine a college with 5 notice boards. The same notice is written by hand on each one.
If the exam date changes, you must correct all 5. Forget one, and some students get the wrong date.

Our old RTube had the same problem:

- The top menu was copied into 5 HTML files. Two of them were missing the Dark button.
- Adding one new video meant editing many places by hand.
- Every thumbnail opened the same video page.

React's answer: **write it once, show it everywhere.**

## 2. The big ideas

| React word | Think of it as | In RTube |
|---|---|---|
| **Component** | A LEGO brick: make it once, use it many times | `Header`, `VideoCard`, `LikeButton` |
| **Props** | Filling in a form: same form, different details | `VideoCard` gets a different `video` each time |
| **State** | The scoreboard: when the score changes, everyone sees it | like count, dark mode, list of videos |
| **JSX** | HTML written inside JavaScript | `<h2>{video.title}</h2>` |
| **Route** | A signboard: this address goes to that page | `/channel` shows `ChannelPage` |

### Component

A component is a function that returns a piece of the screen.

```jsx
function Welcome() {
  return <h2>Welcome to RTube</h2>;
}
```

Now `<Welcome />` works like your own new HTML tag.

### Props

Think of an ID card. The design is the same for everyone; only the name and photo change.
`VideoCard` is the design. The `video` we give it is the details.

```jsx
<VideoCard video={video} />
```

To show all the videos, we say "make one card for each video":

```jsx
{videos.map((video) => <VideoCard key={video.id} video={video} />)}
```

`key` is like a roll number. It helps React tell the cards apart.

### State

State is information that can change while the page is open.

```jsx
const [liked, setLiked] = useState(false);
```

- `liked` is the value now.
- `setLiked` is the only correct way to change it.
- `false` is the starting value.

**Old way:** change the variable, find the button, change its text, change its colour.
**React way:** change the state. React updates the screen for you.

### JSX

It looks like HTML, with a few differences:

| HTML | JSX | Why |
|---|---|---|
| `class="btn"` | `className="btn"` | `class` already means something in JavaScript |
| `onclick="like()"` | `onClick={like}` | we hand over the function itself |
| `<img>` | `<img />` | every tag must be closed |

Curly brackets `{ }` mean "put a JavaScript value here".

## 3. Where is everything?

Think of a restaurant:

| File or folder | Restaurant | Its job |
|---|---|---|
| `index.html` | The empty building | One empty box for React to fill |
| `src/main.jsx` | Switching on the lights | Starts React |
| `src/App.jsx` | The manager | Keeps shared information, decides which page to show |
| `src/data/` | The store room | Video and channel details |
| `src/components/` | Plates and spoons | Small pieces used again and again |
| `src/pages/` | The finished meals | Full pages made from those pieces |
| `src/styles/` | The decoration | CSS, almost the same as before |

## 4. What happens when you click?

**Opening a video**

1. You click "CSS Flexbox Made Easy".
2. The address becomes `/watch/css-flexbox`.
3. `WatchPage` reads `css-flexbox` from the address.
4. It finds that video in the list and shows its details.

One page design works for every video. The browser does not reload.

**Pressing Like**

1. You click 👍.
2. The state changes: `liked` becomes `true` and the count goes up by 1.
3. React redraws the button.

**Subscribing**

The Channel page and the Watch page both need to know if you subscribed. So we keep the answer in
`App.jsx`, above both of them, and pass it down. It is like putting a notice in the main office
instead of inside one classroom. This is called **lifting state up**.

**Dark mode**

Your choice is saved in `localStorage`, a small notebook inside your browser.
That is why it stays after a refresh.

**Uploading a video**

1. You fill in the form. React remembers every letter as you type.
2. You click Upload. The form checks the title and duration.
3. The new video is added to the list in `App.jsx`.
4. Home, Table, Channel and Studio all read that list, so they all update.

If you choose **Private**, the video is listed only in Studio. This just hides it from the other lists,
like keeping a book under the table instead of locking it up. Real privacy needs a login and a server.

## 5. Why does my upload disappear after a refresh?

The list of videos is kept in the page's memory, like writing on a whiteboard. A refresh wipes the board.
New comments, likes and subscriptions are wiped too. To keep them, a real site saves them in a **database**.

Also, the form takes only the video's details. It does not upload a real video file yet.

## 6. Run it yourself

You need Node.js. Open a terminal in the project folder:

```bash
npm install
npm run dev
```

Open the address it prints, usually http://localhost:5173. Press `Ctrl + C` to stop.

## 7. Try these

1. **Easy:** change `SITE_NAME` in `src/config.js`. How many places changed on the screen?
2. **Easy:** copy one video in `src/data/videos.js`, then change its `id` and `title`. Where does it appear?
3. **Medium:** upload one public and one private video. Compare Home and Studio.
4. **Challenge:** like a video, open another page and come back. The like is gone! Why?
   *(Hint: where is the like stored, and where is "subscribed" stored?)*

## 8. Common mistakes

| Mistake | Correct way |
|---|---|
| `likes = likes + 1` | `setLikes(likes + 1)` |
| `videos.push(newVideo)` | `setVideos([newVideo, ...videos])` |
| `onClick={like()}` runs immediately | `onClick={like}` runs on click |
| `<videoCard />` | `<VideoCard />` (component names start with a capital letter) |
| Forgetting `key` in a list | `key={video.id}` |

## 9. Remember this

> **Components** are the bricks. **Props** are the details you give them.
> **State** is what can change. Change the state, and React updates the screen.

Want more depth? Read [html-to-react-guide.md](html-to-react-guide.md), which compares the old and new code.
