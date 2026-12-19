import { Outlet, useLocation } from "react-router";
import Header from "./Header";
import Sidebar from "./Sidebar";
import Footer from "./Footer";
import ScrollToHash from "./ScrollToHash";

// =========================================================
// The page "frame" shared by every route.
// <Outlet /> is the hole where the current page (HomePage, WatchPage...)
// is drawn. Clicking a link swaps ONLY the Outlet; Header and Footer
// stay on screen - no white flash, no re-download.
// =========================================================
export default function Layout() {
  const { pathname } = useLocation();
  const isHome = pathname === "/";

  return (
    // OLD: <body class="home"> on index.html only (to make room for the sidebar).
    <div className={isHome ? "home" : undefined}>
      <ScrollToHash />
      <Header />
      {isHome && <Sidebar />}
      <Outlet />
      <Footer />
    </div>
  );
}
