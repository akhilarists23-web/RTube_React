import { useState } from "react";
import { BrowserRouter, Route, Routes } from "react-router";
import { initialVideos } from "./data/videos";
import ThemeProvider from "./context/ThemeProvider";
import Layout from "./components/Layout";
import HomePage from "./pages/HomePage";
import TablePage from "./pages/TablePage";
import WatchPage from "./pages/WatchPage";
import ChannelPage from "./pages/ChannelPage";
import UploadPage from "./pages/UploadPage";
import StudioPage from "./pages/StudioPage";
import NotFoundPage from "./pages/NotFoundPage";

// =========================================================
// App = the top of the component tree.
//
// 1. STATE that many pages share lives HERE ("lifting state up"):
//      videos      - Home, Table, Watch, Channel, Studio, Upload all use it
//      subscribed  - Channel page and Watch page show the same button
//    Pages receive it as props. Data flows DOWN (parent -> child);
//    changes flow UP through functions like onUpload / onToggleSubscribe.
//
// 2. ROUTES replace the 5 separate .html files:
//      index.html          ->  /
//      table-videos.html   ->  /table-videos
//      watch.html          ->  /watch/:videoId   (one page, every video)
//      channel.html        ->  /channel
//      upload.html         ->  /upload
//      analytics.html      ->  /studio           (was a broken link!)
// =========================================================
export default function App() {
  const [videos, setVideos] = useState(initialVideos);
  const [subscribed, setSubscribed] = useState(false);

  // Private videos are hidden from the public pages. Calculated, not stored:
  // there is still only ONE list of videos. (Studio gets the full list.)
  const publicVideos = videos.filter((v) => v.visibility !== "private");

  function toggleSubscribe() {
    setSubscribed(!subscribed);
  }

  function addVideo(newVideo) {
    // Never change state directly (videos.push). Make a NEW array.
    setVideos([newVideo, ...videos]);
  }

  function addComment(videoId, comment) {
    setVideos(
      videos.map((v) => (v.id === videoId ? { ...v, comments: [comment, ...v.comments] } : v))
    );
  }

  return (
    <ThemeProvider>
      <BrowserRouter>
        <Routes>
          {/* Layout draws Header + Footer once; the child route fills <Outlet /> */}
          <Route element={<Layout />}>
            <Route path="/" element={<HomePage videos={publicVideos} />} />
            <Route path="/table-videos" element={<TablePage videos={publicVideos} />} />
            <Route
              path="/watch/:videoId"
              element={
                <WatchPage
                  videos={videos}
                  subscribed={subscribed}
                  onToggleSubscribe={toggleSubscribe}
                  onAddComment={addComment}
                />
              }
            />
            <Route
              path="/channel"
              element={<ChannelPage videos={publicVideos} subscribed={subscribed} onToggleSubscribe={toggleSubscribe} />}
            />
            <Route path="/upload" element={<UploadPage videos={videos} onUpload={addVideo} />} />
            <Route path="/studio" element={<StudioPage videos={videos} />} />
            <Route path="*" element={<NotFoundPage />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </ThemeProvider>
  );
}
