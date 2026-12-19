import { useState } from "react";
import { useNavigate } from "react-router";
import { SITE_NAME } from "../config";

// Turn "React in 20 Minutes" into "react-in-20-minutes" (used in the URL)
// \p{L} = a letter in ANY language, \p{M} = vowel signs, \p{N} = digits,
// so Telugu or Hindi titles get a proper id too.
function makeId(title) {
  return title.toLowerCase().trim().replace(/[^\p{L}\p{M}\p{N}]+/gu, "-").replace(/(^-|-$)/g, "");
}

// =========================================================
// OLD: upload.html said "Coming soon" with a disabled button.
// NEW: a real form. Each input is "controlled": its value lives in state.
//   On submit we call onUpload(newVideo). App.jsx adds it to the videos
//   array, and EVERY page (Home, Table, Channel count, Up next, Studio)
//   updates by itself. Private videos show only in Studio. This is the "add one video" warm-up activity,
//   solved in React.
// (The video is kept in memory only - a refresh removes it. Saving to a
//  server/database is the next step: fetch() + a backend.)
// =========================================================
export default function UploadPage({ videos, onUpload }) {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    title: "",
    description: "",
    duration: "",
    category: "Web Development",
    tags: "",
    visibility: "public",
  });
  const [error, setError] = useState("");

  // ONE change handler for every input: the input's `name` says which field
  function handleChange(event) {
    const { name, value } = event.target;
    setForm({ ...form, [name]: value }); // copy the old object, replace one field
  }

  function handleSubmit(event) {
    event.preventDefault();
    const id = makeId(form.title);

    if (form.title.trim().length < 5) {
      setError("Title must be at least 5 characters.");
      return;
    }
    if (id === "") {
      setError("Title must contain letters or numbers.");
      return;
    }
    if (!/^\d{1,2}:\d{2}$/.test(form.duration)) {
      setError("Duration must look like 12:34.");
      return;
    }
    if (videos.some((v) => v.id === id)) {
      setError("A video with this title already exists.");
      return;
    }

    onUpload({
      id,
      title: form.title.trim(),
      channel: "CodeCampus",
      views: "0",
      age: "just now",
      duration: form.duration,
      isNew: true,
      likes: 0,
      category: form.category,
      visibility: form.visibility,
      description: form.description.trim() || "No description yet.",
      chapters: [],
      tags: form.tags.split(",").map((t) => t.trim().replace(/^#/, "")).filter(Boolean),
      comments: [],
    });
    navigate(`/watch/${id}`); // go straight to the new video's page
  }

  return (
    <main>
      <title>{`Upload | ${SITE_NAME}`}</title>
      <h2>Upload a video</h2>
      <p>Fill the form. A public video appears everywhere on the site immediately. A private one is listed only in Studio.</p>

      <form className="upload-form" onSubmit={handleSubmit}>
        <label>
          Video title *
          <input name="title" value={form.title} onChange={handleChange} placeholder="React in 20 Minutes" />
        </label>

        <label>
          Description
          <textarea name="description" rows="3" value={form.description} onChange={handleChange} />
        </label>

        <label>
          Duration (mm:ss) *
          <input name="duration" value={form.duration} onChange={handleChange} placeholder="15:40" />
        </label>

        <label>
          Category
          <select name="category" value={form.category} onChange={handleChange}>
            <option>Web Development</option>
            <option>Data Structures &amp; Algorithms</option>
            <option>Placement Preparation</option>
            <option>Tools (Git, VS Code)</option>
          </select>
        </label>

        <label>
          Tags (comma separated)
          <input name="tags" value={form.tags} onChange={handleChange} placeholder="react, javascript" />
        </label>

        <fieldset>
          <legend>Visibility</legend>
          <label className="radio">
            <input type="radio" name="visibility" value="public" checked={form.visibility === "public"} onChange={handleChange} />
            Public
          </label>
          <label className="radio">
            <input type="radio" name="visibility" value="private" checked={form.visibility === "private"} onChange={handleChange} />
            Private
          </label>
        </fieldset>

        {/* Conditional rendering: the error line exists only when there is an error */}
        {error && <p className="form-error">{error}</p>}

        <button className="btn" type="submit">Upload</button>
      </form>

      {/* Live preview - proves the state changes on every key press */}
      <p className="preview">
        Preview: <strong>{form.title || "(no title)"}</strong> &middot; {form.duration || "--:--"} &middot; {form.visibility}
      </p>
    </main>
  );
}
