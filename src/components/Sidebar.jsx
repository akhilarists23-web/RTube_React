import { Link } from "react-router";

// OLD: <aside class="sidebar"> existed only inside index.html.
// NEW: a component. Today only HomePage uses it; tomorrow any page can.
const sidebarLinks = [
  { to: "/", label: "Home" },
  { to: "/#trending", label: "Trending" },
  { to: "/table-videos", label: "All videos" },
  { to: "/channel", label: "Subscriptions" },
  { to: "/upload", label: "Upload" },
  { to: "/studio", label: "Studio" },
];

export default function Sidebar() {
  return (
    <aside className="sidebar">
      {sidebarLinks.map((link) => (
        <Link key={link.label} to={link.to}>
          {link.label}
        </Link>
      ))}
    </aside>
  );
}
