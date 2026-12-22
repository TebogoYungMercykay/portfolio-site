import BackgroundAnimation from "./BackgroundAnimation";

/** Decorative: hidden from assistive technology and never takes pointer events. */
export default function SiteBackdrop() {
  return (
    <div className="backdrop" aria-hidden="true">
      <BackgroundAnimation />
      <div className="backdrop-band" />
      <div className="backdrop-light" />
    </div>
  );
}
