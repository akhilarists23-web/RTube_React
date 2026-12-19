import { Link } from "react-router";
import { SITE_NAME } from "../config";

export default function Footer() {
  // The year is calculated, not typed - it will never be out of date.
  const year = new Date().getFullYear();
  return (
    <footer>
      <p>
        <small>
          &copy; {year} {SITE_NAME} &middot; <Link to="/channel#about">About the channel</Link> &middot;{" "}
          <a href="#top" onClick={(e) => { e.preventDefault(); window.scrollTo(0, 0); }}>
            Back to top
          </a>
        </small>
      </p>
    </footer>
  );
}
