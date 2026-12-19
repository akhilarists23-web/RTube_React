import { Link } from "react-router";
import { SITE_NAME } from "../config";

// Shown for any address that matches no route (path="*"), and for
// /watch/<unknown-id>. In plain HTML a wrong link just gave a browser 404.
export default function NotFoundPage({ message = "This page does not exist." }) {
  return (
    <main>
      <title>{`Not found | ${SITE_NAME}`}</title>
      <h2>404 - Not found</h2>
      <p>{message}</p>
      <p>
        <Link to="/">&larr; Back to home</Link>
      </p>
    </main>
  );
}
