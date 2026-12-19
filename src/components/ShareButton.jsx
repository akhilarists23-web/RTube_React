import { useState } from "react";

// OLD: alert("Link copied: ...?v=html-basics")  - fake, and always the same video.
// NEW: really copies the CURRENT page address, and shows "Copied!" for 2 seconds
//      using state instead of a blocking alert() pop-up.
export default function ShareButton() {
  const [copied, setCopied] = useState(false);

  async function share() {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.prompt("Copy this link:", window.location.href);
    }
  }

  return (
    <button className="btn" onClick={share}>
      {copied ? "✓ Copied!" : "↗ Share"}
    </button>
  );
}
