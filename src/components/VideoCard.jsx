import { Link } from "react-router";
import { DEFAULT_THUMB } from "../data/videos";

// =========================================================
// OLD: the same card was typed 15 times, in THREE different designs:
//   index.html         -> duration on top of the thumbnail + NEW badge
//   table-videos.html  -> duration in the text line
//   watch.html Up next -> small thumbnail + title + views
//   ...and every thumbnail linked to the SAME watch.html.
//
// NEW: ONE component. The data comes in through `props`
// (like function parameters). The `layout` prop picks the design.
// Every card links to its OWN page: /watch/html-basics, /watch/css-flexbox ...
// =========================================================
export default function VideoCard({ video, layout = "grid" }) {
  const watchUrl = `/watch/${video.id}`;
  const thumb = video.thumb || DEFAULT_THUMB;

  // Design 3: compact row used in the "Up next" list
  if (layout === "compact") {
    return (
      <li>
        <Link to={watchUrl}>
          <img src={thumb} alt="" width="168" />
          {video.title}
        </Link>
        <br />
        <small>
          {video.channel} &middot; {video.views} views
        </small>
      </li>
    );
  }

  // Design 1 (grid) and design 2 (table) share most of the markup
  return (
    <div className="video-card" id={`video-${video.id}`}>
      <div className="thumb">
        <Link to={watchUrl}>
          <img src={thumb} alt={`Thumbnail: ${video.title}`} width="320" />
        </Link>
        {layout === "grid" && <span className="duration">{video.duration}</span>}
        {/* Conditional rendering: the badge exists only if video.isNew is true */}
        {layout === "grid" && video.isNew && <span className="badge-new">NEW</span>}
      </div>
      <h3>
        {/* {video.title} is ALWAYS shown as text: React escapes it, so
            a title like <img onerror=...> cannot run as code (no XSS). */}
        <Link to={watchUrl}>{video.title}</Link>
      </h3>
      <p>
        <span className="channel">{video.channel}</span>
      </p>
      <p>
        <span className="views">{video.views} views</span> &middot; <span className="age">{video.age}</span>
        {layout === "table" && (
          <>
            {" "}
            &middot; <span className="duration">{video.duration}</span>
          </>
        )}
      </p>
    </div>
  );
}
