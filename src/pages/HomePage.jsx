import { useState } from "react";
import { Link } from "react-router";
import { SITE_NAME } from "../config";
import VideoCard from "../components/VideoCard";

const categories = ["Web Development", "Data Structures & Algorithms", "Placement Preparation", "Tools (Git, VS Code)"];

// =========================================================
// OLD: index.html had 6 video-card blocks typed by hand (60 lines).
// NEW: {videos.map(...)} - 6 cards, or 600, from ONE line.
// =========================================================
export default function HomePage({ videos }) {
  // OLD: personalise() used two prompt() pop-ups + innerText.
  // NEW: a small form. The greeting is CALCULATED from state.
  const [name, setName] = useState("");
  const [branch, setBranch] = useState("CSE");
  const [showForm, setShowForm] = useState(false);
  const [savedName, setSavedName] = useState("");
  const [savedBranch, setSavedBranch] = useState("");

  function handleSubmit(event) {
    event.preventDefault();
    if (name.trim() === "") return;
    setSavedName(name.trim());
    setSavedBranch(branch);
    setShowForm(false);
  }

  const greeting = savedName
    ? `Hi ${savedName}! Videos picked for ${savedBranch} students`
    : "Learn. Code. Get placed.";

  return (
    <main>
      {/* React 19: a <title> anywhere in a component is moved into <head> */}
      <title>{`${SITE_NAME} | Home`}</title>

      <section>
        <h2 id="greeting">{greeting}</h2>
        <p>
          {SITE_NAME} is a <strong>video-sharing platform</strong> for engineering students. Watch short,{" "}
          <em>practical</em> coding videos made by students and trainers.
        </p>

        {showForm ? (
          <form className="inline-form" onSubmit={handleSubmit}>
            <input placeholder="Your name" value={name} onChange={(e) => setName(e.target.value)} autoFocus />
            <select value={branch} onChange={(e) => setBranch(e.target.value)}>
              {["CSE", "ECE", "EEE", "MECH", "CIVIL"].map((b) => (
                <option key={b}>{b}</option>
              ))}
            </select>
            <button className="btn" type="submit">Save</button>
            <button className="btn" type="button" onClick={() => setShowForm(false)}>Cancel</button>
          </form>
        ) : (
          <button className="btn" onClick={() => setShowForm(true)}>Personalise my feed</button>
        )}
      </section>

      <h3>Browse by category</h3>
      <ul className="categories">
        {categories.map((c) => (
          <li key={c}>{c}</li>
        ))}
      </ul>

      <section id="trending">
        <h2>Trending this week</h2>
        <div className="video-grid">
          {/* key helps React tell the cards apart when the list changes */}
          {videos.map((video) => (
            <VideoCard key={video.id} video={video} layout="grid" />
          ))}
        </div>
      </section>

      <section>
        <h2>How {SITE_NAME} works</h2>
        <ol>
          <li>Watch videos on the <Link to="/#trending">Trending</Link> list</li>
          <li>Follow a <Link to="/channel">channel</Link> you like</li>
          <li><Link to="/upload">Upload</Link> your own coding video</li>
        </ol>
      </section>
    </main>
  );
}
