/** A numbered step written as a shell prompt, like the lab pages: ~/home$ cd 02-experience */
export default function StepPath({ index, name }: { index: string; name: string }) {
  const slug = name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
  return (
    <p className="eyebrow eyebrow-path">
      <span className="sr-only">
        Step {index}: {name}
      </span>
      <span aria-hidden="true">
        <span className="path-prompt">~/home$</span> cd{" "}
        <span className="path-step">
          {index}-{slug}
        </span>
      </span>
    </p>
  );
}
