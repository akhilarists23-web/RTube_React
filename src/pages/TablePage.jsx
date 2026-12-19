import { SITE_NAME } from "../config";
import VideoCard from "../components/VideoCard";

// Split [a,b,c,d,e,f,g] into rows of 3: [[a,b,c],[d,e,f],[g]]
function chunk(list, size) {
  const rows = [];
  for (let i = 0; i < list.length; i += size) {
    rows.push(list.slice(i, i + size));
  }
  return rows;
}

// =========================================================
// OLD: table-videos.html - 6 cards typed by hand, 3 per <tr>.
//   A 7th video meant adding a new <tr> by hand.
// NEW: the rows are CALCULATED from the array. Add a video -> a new
//   row appears automatically when needed.
// =========================================================
export default function TablePage({ videos }) {
  return (
    <main>
      <title>{`${SITE_NAME} | Table Videos`}</title>
      <h2>All videos</h2>
      <p>The same trending videos, laid out as a <strong>table</strong> of video cards.</p>

      <table className="video-table">
        <caption>Trending this week ({videos.length} videos)</caption>
        <tbody>
          {chunk(videos, 3).map((row, rowIndex) => (
            <tr key={rowIndex}>
              {row.map((video) => (
                <td key={video.id}>
                  {/* Same VideoCard as Home - only the layout prop differs */}
                  <VideoCard video={video} layout="table" />
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </main>
  );
}
