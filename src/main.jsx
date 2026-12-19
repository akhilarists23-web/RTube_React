import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
// OLD: <link rel="stylesheet" href="css/style.css"> in every HTML file.
// NEW: imported once here; Vite adds it to the page for us.
import "./styles/style.css";        // the SAME stylesheet from the HTML project
import "./styles/react-additions.css"; // small extras for new React-only features
import App from "./App.jsx";

// React takes over ONE element: <div id="root"> in index.html.
// Everything you see on screen is drawn inside it by React.
createRoot(document.getElementById("root")).render(
  <StrictMode>
    <App />
  </StrictMode>
);
