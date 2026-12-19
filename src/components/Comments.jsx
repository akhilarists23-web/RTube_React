import { useState } from "react";

// =========================================================
// OLD: <h3>Comments (3)</h3> - the 3 was typed by hand, and there was
//   no way to add a comment.
// NEW: the count is {comments.length} - always correct.
//   A "controlled input": the textbox value lives in state, and the
//   state changes on every key press (onChange).
// =========================================================
export default function Comments({ comments, onAdd }) {
  const [text, setText] = useState("");

  function handleSubmit(event) {
    event.preventDefault(); // stop the browser from reloading the page
    if (text.trim() === "") return;
    onAdd({ user: "You", age: "just now", text: text.trim() });
    setText(""); // clear the box
  }

  return (
    <>
      <h3 id="comments">Comments ({comments.length})</h3>

      <form className="comment-form" onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Add a comment..."
          value={text}
          onChange={(e) => setText(e.target.value)}
        />
        <button className="btn" type="submit" disabled={text.trim() === ""}>
          Comment
        </button>
      </form>

      {comments.length === 0 ? (
        <p>No comments yet. Be the first!</p>
      ) : (
        <ul className="comments">
          {comments.map((c, index) => (
            <li key={index}>
              <strong>{c.user}</strong> <small>{c.age}</small>
              <br />
              {c.text}
            </li>
          ))}
        </ul>
      )}
    </>
  );
}
