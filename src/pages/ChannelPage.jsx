import { Link } from "react-router";
import { SITE_NAME } from "../config";
import { channel } from "../data/channel";
import SubscribeButton from "../components/SubscribeButton";

// =========================================================
// OLD: "250K subscribers · 6 videos" typed by hand - wrong as soon as
//   a video is added.
// NEW: both numbers are CALCULATED:
//   videos.length                      -> always the real count
//   channel.subscribers + (subscribed ? 1 : 0)  -> goes up when you subscribe
// =========================================================
export default function ChannelPage({ videos, subscribed, onToggleSubscribe }) {
  const subscriberCount = channel.subscribers + (subscribed ? 1 : 0);
  const channelVideos = videos.filter((v) => v.channel === channel.name);

  return (
    <main>
      <title>{`${channel.name} | ${SITE_NAME}`}</title>
      <img src={channel.banner} alt={`${channel.name} channel banner`} className="channel-banner" />

      <div className="channel-info">
        <img src={channel.avatar} alt={`${channel.name} channel picture`} width="80" />
        <h2>{channel.name}</h2>
        <p>
          <span className="subscribers">
            {subscriberCount.toLocaleString("en-IN")} subscribers &middot; {channelVideos.length} videos
          </span>
          <SubscribeButton subscribed={subscribed} onToggle={onToggleSubscribe} />
        </p>
        <p>
          <a href="#about">More about this channel</a>
        </p>
      </div>

      <h3>Placement preparation playlist</h3>
      <ol className="playlist">
        <li><Link to="/watch/html-basics">HTML in 10 Minutes</Link></li>
        <li>
          <Link to="/watch/dsa-arrays">DSA: Arrays Explained</Link>
          <ul>
            <li>Part 1: Basics</li>
            <li>Part 2: Two-pointer technique</li>
          </ul>
        </li>
        <li><Link to="/watch/infosys-interview">Cracking the Infosys Interview</Link></li>
      </ol>

      <h3>All videos from {channel.name}</h3>
      <ol className="playlist">
        {channelVideos.map((v) => (
          <li key={v.id}>
            <Link to={`/watch/${v.id}`}>{v.title}</Link> <small>({v.duration})</small>
          </li>
        ))}
      </ol>

      <h3>Contact and links</h3>
      <ul>
        <li><a href={`mailto:${channel.email}`}>Business enquiries: {channel.email}</a></li>
        <li><a href={`tel:${channel.phone}`}>Call: {channel.phone}</a></li>
        <li><a href="https://github.com/" target="_blank" rel="noopener">CodeCampus on GitHub</a> (opens in a new tab)</li>
        <li><a href="https://developer.mozilla.org/en-US/docs/Web/HTML" target="_blank" rel="noopener">MDN HTML reference</a> (opens in a new tab)</li>
        <li><a href="https://react.dev/" target="_blank" rel="noopener">Official React docs</a> (opens in a new tab)</li>
        <li><Link to="/watch/html-basics#comments">Read the latest comments</Link></li>
      </ul>

      <h3 id="about">About</h3>
      <dl>
        <dt>Joined</dt>
        <dd>{channel.joined}</dd>
        <dt>Location</dt>
        <dd>{channel.location}</dd>
        <dt>Total views</dt>
        <dd>{channel.totalViews}</dd>
        <dt>Description</dt>
        <dd>{channel.description}</dd>
      </dl>
    </main>
  );
}
