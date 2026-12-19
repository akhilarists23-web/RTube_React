import { useEffect } from "react";
import { useLocation } from "react-router";

// In a normal website the browser jumps to #trending / #comments by itself,
// because it loads a whole new page. In a Single Page App the page is NOT
// reloaded, so we do the jump ourselves after each navigation.
export default function ScrollToHash() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      document.getElementById(hash.slice(1))?.scrollIntoView();
    } else {
      window.scrollTo(0, 0); // new page -> start at the top
    }
  }, [pathname, hash]);

  return null; // draws nothing, it only does a side job
}
