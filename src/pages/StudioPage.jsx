import { Link } from "react-router";
import { SITE_NAME } from "../config";

// "1.2M" -> 1200000, "845K" -> 845000, "0" -> 0
function parseViews(text) {
  const number = parseFloat(text);
  if (text.endsWith("M")) return number * 1_000_000;
  if (text.endsWith("K")) return number * 1_000;
  return number || 0;
}

// =========================================================
// OLD: every page linked to analytics.html ("Studio") - that file never
//   existed. The CSS for table.analytics was written but unused.
// NEW: the page exists, and ALL its numbers are calculated from the same
//   videos array - totals in the footer use .reduce().
// =========================================================
export default function StudioPage({ videos }) {
  const totalViews = videos.reduce((sum, v) => sum + parseViews(v.views), 0);
  const totalLikes = videos.reduce((sum, v) => sum + v.likes, 0);
  const totalComments = videos.reduce((sum, v) => sum + v.comments.length, 0);

  return (
    <main>
      <title>{`Studio | ${SITE_NAME}`}</title>
      <h2>Channel analytics</h2>

      <table className="analytics">
        <caption>Performance of {videos.length} videos</caption>
        <thead>
          <tr>
            <th>Video</th>
            <th>Duration</th>
            <th>Views</th>
            <th>Likes</th>
            <th>Comments</th>
          </tr>
        </thead>
        <tbody>
          {videos.map((v) => (
            <tr key={v.id}>
              <td><Link to={`/watch/${v.id}`}>{v.title}</Link>{v.visibility === "private" && " (private)"}</td>
              <td>{v.duration}</td>
              <td>{parseViews(v.views).toLocaleString("en-IN")}</td>
              <td>{v.likes.toLocaleString("en-IN")}</td>
              <td>{v.comments.length}</td>
            </tr>
          ))}
        </tbody>
        <tfoot>
          <tr>
            <td>Total</td>
            <td></td>
            <td>{totalViews.toLocaleString("en-IN")}</td>
            <td>{totalLikes.toLocaleString("en-IN")}</td>
            <td>{totalComments}</td>
          </tr>
        </tfoot>
      </table>
    </main>
  );
}
