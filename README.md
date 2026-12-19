# RTube (React version)

The **same RTube app** the class built in plain HTML, CSS and JS (`../../ISTS_RTube`),
rebuilt with **React 19 + React Router + Vite**.

📘 **Teaching guide:** [docs/html-to-react-guide.md](docs/html-to-react-guide.md) explains every
file, compares plain JS and React side by side, and includes a class plan, exercises and quiz questions.

📗 **Student notes:** [docs/student-notes.md](docs/student-notes.md) explains the app in simple, everyday language.

## Run it

```bash
npm install
npm run dev      # http://localhost:5173
npm run lint     # check the code with ESLint
npm run build    # production build in dist/
```

## Pages

| Address | Component | Was (plain version) |
|---|---|---|
| `/` | `pages/HomePage.jsx` | `index.html` |
| `/table-videos` | `pages/TablePage.jsx` | `table-videos.html` |
| `/watch/:videoId` | `pages/WatchPage.jsx` | `watch.html` (only one video) |
| `/channel` | `pages/ChannelPage.jsx` | `channel.html` |
| `/upload` | `pages/UploadPage.jsx` | `upload.html` ("coming soon") |
| `/studio` | `pages/StudioPage.jsx` | `analytics.html` (broken link) |
| anything else | `pages/NotFoundPage.jsx` | browser 404 |

## Where things live

```
src/
  main.jsx               starts React, imports the CSS
  App.jsx                routes + shared state (videos, subscribed)
  config.js              SITE_NAME
  data/videos.js         every video fact, written once
  data/channel.js        channel facts
  context/               dark mode (Context + useEffect + localStorage)
  components/            Header, Sidebar, Footer, Layout, VideoCard, LikeButton,
                         ShareButton, SubscribeButton, Comments, ScrollToHash
  pages/                 one component per page
  styles/style.css       the original stylesheet (one selector changed)
  styles/react-additions.css  styles for the new forms
public/images, public/videos  same assets as the plain version
```
