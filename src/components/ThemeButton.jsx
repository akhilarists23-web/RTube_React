import { useTheme } from "../context/theme";

// OLD: <button id="themeBtn" onclick="toggleTheme()">  +  btn.innerHTML = "..."
// NEW: the label is CALCULATED from state. No id, no innerHTML.
export default function ThemeButton() {
  const { dark, toggleTheme } = useTheme();
  return (
    <button className="theme-btn" onClick={toggleTheme}>
      {dark ? "☀️ Light" : "🌙 Dark"}
    </button>
  );
}
