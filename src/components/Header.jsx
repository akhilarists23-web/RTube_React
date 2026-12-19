import { Link, NavLink } from "react-router";
import { SITE_NAME } from "../config";
import ThemeButton from "./ThemeButton";

// The menu is DATA. Adding a page = adding one object here.
const navLinks = [
  { to: "/", label: "Home" },
  { to: "/#trending", label: "Trending" },
  { to: "/table-videos", label: "Table Videos" },
  { to: "/channel", label: "Channel" },
  { to: "/upload", label: "Upload" },
  { to: "/studio", label: "Studio" },
];

// =========================================================
// OLD: this <header> was copy-pasted into 5 HTML files.
//   - upload.html and table-videos.html forgot the dark-mode button
//   - "Studio" pointed to analytics.html, which did not exist (6 places)
// NEW: written ONCE. Layout.jsx shows it on every page, so it is
//   impossible for one page to have a different header.
// =========================================================
export default function Header() {
  return (
    <header>
      {/* <a href="index.html"> becomes <Link to="/">: no page reload */}
      <Link to="/">
        <img src="/images/logo.png" alt={`${SITE_NAME} logo`} width="40" />
      </Link>
      <h1>{SITE_NAME}</h1>
      <nav>
        {navLinks.map((link, index) => (
          <span key={link.to}>
            {index > 0 && " | "}
            {/* NavLink adds class="active" to the link of the current page.
                Links with a #hash use a plain Link (NavLink ignores the hash). */}
            {link.to.includes("#") ? (
              <Link to={link.to}>{link.label}</Link>
            ) : (
              <NavLink to={link.to} end>
                {link.label}
              </NavLink>
            )}
          </span>
        ))}
      </nav>
      <ThemeButton />
    </header>
  );
}
