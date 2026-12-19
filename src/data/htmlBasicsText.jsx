// Text with formatting (bold, highlight, H2O...) for the "HTML in 10 Minutes" video.
// It is JSX, so it lives in a .jsx file. videos.js imports it like any other value.
export const htmlBasicsDescription = (
  <>
    Learn the <strong>basics of HTML</strong> in just 10 minutes. Perfect for <em>first-year</em> students
    and anyone preparing for placements. <mark>NEW:</mark> notes PDF added below.
  </>
);

export const htmlBasicsBonus = (
  <>
    Bonus examples from the video: water is H<sub>2</sub>O, area is m<sup>2</sup>, and a tag looks like
    &lt;p&gt;. Course fee: <del>&#8377;499</del> <ins>FREE</ins>.
  </>
);
