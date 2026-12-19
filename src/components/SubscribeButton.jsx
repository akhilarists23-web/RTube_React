// =========================================================
// OLD (js/app.js): `subscribed` was a global variable, and the function had
//   to update the variable + innerText + classList (3 things in sync).
//   Go to another page and come back -> "Subscribe" again (state lost).
//
// NEW: this component does NOT own the state. The state lives in App.jsx
//   and comes in as props ("lifting state up"). Because App never reloads,
//   the Channel page AND the Watch page show the same, remembered value.
// =========================================================
export default function SubscribeButton({ subscribed, onToggle }) {
  function handleClick() {
    if (subscribed && !window.confirm("Unsubscribe from CodeCampus?")) {
      return; // user pressed Cancel
    }
    onToggle();
  }

  return (
    <button className={subscribed ? "subscribe-btn subscribed" : "subscribe-btn"} onClick={handleClick}>
      {subscribed ? "Subscribed ✓" : "Subscribe"}
    </button>
  );
}
