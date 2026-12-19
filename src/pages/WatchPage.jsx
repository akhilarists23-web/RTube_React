import { Link, useParams } from "react-router";
import { SITE_NAME } from "../config";
import LikeButton from "../components/LikeButton";
import ShareButton from "../components/ShareButton";
import SubscribeButton from "../components/SubscribeButton";
import Comments from "../components/Comments";
import VideoCard from "../components/VideoCard";
import { DEFAULT_THUMB } from "../data/videos";
import NotFoundPage from "./NotFoundPage";

// =========================================================
// OLD: ONE watch.html, hard-coded to "HTML in 10 Minutes".
//   Clicking any other thumbnail still showed the HTML video.
// NEW: ONE component that works for EVERY video.
//   The route is  /watch/:videoId  - useParams() reads the :videoId
//   part of the address, and we look the video up in the array.
//   It is a template that is filled with data.
// =========================================================
export default function WatchPage({ videos, subscribed, onToggleSubscribe, onAddComment }) {
  const { videoId } = useParams(); // e.g. "css-flexbox"
  const video = videos.find((v) => v.id === videoId);

  if (!video) {
    return <NotFoundPage message={`No video with id "${videoId}".`} />;
  }

  // Up next = every OTHER public video (calculated, not typed)
  const upNext = videos.filter((v) => v.id !== video.id && v.visibility !== "private").slice(0, 4);

  return (
    <main className="watch-layout">
      <title>{`${video.title} | ${SITE_NAME}`}</title>

      <div className="watch-primary">
        {/* Show each player only if this video has one */}
        {video.videoFile && (
          <video key={video.id} src={video.videoFile} poster={video.thumb} controls>
            Your browser does not support the video tag.
          </video>
        )}
        {video.youtubeId && (
          <iframe
            src={`https://www.youtube.com/embed/${video.youtubeId}`}
            title="YouTube video player"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            referrerPolicy="strict-origin-when-cross-origin"
            allowFullScreen
          />
        )}
        {!video.videoFile && !video.youtubeId && (
          <img src={video.thumb || DEFAULT_THUMB} alt={video.title} className="poster-only" />
        )}

        <h2 className="video-title">{video.title}</h2>
        <p>
          <small>
            {video.views} views &middot; {video.age}
            {video.category && <> &middot; {video.category}</>}
            {video.visibility === "private" && <> &middot; Private</>}
          </small>{" "}
          &middot;{" "}
          <Link to="/channel">
            <strong>{video.channel}</strong>
          </Link>{" "}
          &middot; <a href="#comments">Jump to comments</a>
        </p>

        <p className="actions">
          {/* key={video.id}: a new video gets a fresh LikeButton with its own count */}
          <LikeButton key={video.id} initialLikes={video.likes} />
          <ShareButton />
          <SubscribeButton subscribed={subscribed} onToggle={onToggleSubscribe} />
        </p>

        <h3>Description</h3>
        <p>{video.description}</p>
        {video.bonus && <p>{video.bonus}</p>}
        {video.notesFile && (
          <p>
            <a href={video.notesFile} download>Download the notes (PDF)</a>
          </p>
        )}

        {video.chapters?.length > 0 && (
          <>
            <h3>Chapters</h3>
            <pre className="chapters">{video.chapters.join("\n")}</pre>
          </>
        )}

        {video.tags?.length > 0 && (
          <>
            <h3>Tags</h3>
            <ul className="tags">
              {video.tags.map((tag) => (
                <li key={tag}>#{tag}</li>
              ))}
            </ul>
          </>
        )}

        <Comments comments={video.comments} onAdd={(comment) => onAddComment(video.id, comment)} />
      </div>

      <aside className="watch-secondary">
        <h3>Up next</h3>
        <ol className="up-next">
          {upNext.map((v) => (
            <VideoCard key={v.id} video={v} layout="compact" />
          ))}
        </ol>
      </aside>
    </main>
  );
}
