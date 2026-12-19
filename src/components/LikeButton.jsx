import { useState } from "react";

// =========================================================
// OLD (js/app.js):
//   let likes = 9800;  let liked = false;           <- global variables
//   function likeVideo() {
//     ...change the variables...
//     document.getElementById("likeCount").innerText = likes;      step 1
//     document.getElementById("likeBtn").classList.toggle("active"); step 2
//   }
//   Forget step 2 and the screen lies. Also 9800 was typed again in watch.html.
//
// NEW: likes and liked are STATE. We only change the state;
//   React re-draws the button. Count and colour are both CALCULATED
//   from the same state, so they can never disagree.   UI = f(state)
// =========================================================
export default function LikeButton({ initialLikes }) {
  const [likes, setLikes] = useState(initialLikes);
  const [liked, setLiked] = useState(false);

  function toggle() {
    setLikes(liked ? likes - 1 : likes + 1);
    setLiked(!liked);
  }

  return (
    <button className={liked ? "btn active" : "btn"} onClick={toggle}>
      👍 {likes.toLocaleString("en-IN")}
    </button>
  );
}
