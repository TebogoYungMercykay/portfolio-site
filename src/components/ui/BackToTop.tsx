/** Always in the bottom-right corner. It bobs gently; the shadow under it does most of the work. */
export default function BackToTop() {
  return (
    <a href="#top" className="to-top" aria-label="Back to top">
      <span className="to-top-btn">
        <i className="bx bx-up-arrow-alt" aria-hidden="true" />
      </span>
      <span className="to-top-shadow" aria-hidden="true" />
    </a>
  );
}
