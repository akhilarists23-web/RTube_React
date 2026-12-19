import { useEffect, useState } from "react";
import { ThemeContext } from "./theme";

// =========================================================
// OLD (js/app.js):
//   function toggleTheme() {
//     document.body.classList.toggle("dark");
//     let btn = document.getElementById("themeBtn");
//     if (...) btn.innerHTML = "Light"; else btn.innerHTML = "Dark";
//   }
//   Problem: every page is a NEW HTML document, so dark mode was lost
//   as soon as you clicked a link.
//
// NEW: the theme is STATE that lives above all pages. Navigating between
//   pages does not reload the app, so the state survives. We also save it
//   in localStorage so it survives a browser refresh.
// =========================================================
export default function ThemeProvider({ children }) {
  const [dark, setDark] = useState(() => localStorage.getItem("theme") === "dark");

  // useEffect = "after React draws the screen, also do this side job".
  // Runs again only when `dark` changes. The CSS still uses body.dark,
  // exactly like the HTML version, so style.css did not have to change.
  useEffect(() => {
    document.body.classList.toggle("dark", dark);
    localStorage.setItem("theme", dark ? "dark" : "light");
  }, [dark]);

  function toggleTheme() {
    setDark(!dark);
  }

  return <ThemeContext value={{ dark, toggleTheme }}>{children}</ThemeContext>;
}
