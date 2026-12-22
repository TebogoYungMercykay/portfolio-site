/** A numbered step written as a path from root, like a folder: /home/01-about. */
export default function StepPath({ index, name }: { index: string; name: string }) {
  const slug = name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
  return (
    <p className="eyebrow eyebrow-path">
      <span className="sr-only">
        Step {index}: {name}
      </span>
      <span aria-hidden="true">
        <span className="path-root">/home/</span>
        <span className="index">{index}</span>
        <span className="path-name">-{slug}</span>
      </span>
    </p>
  );
}
