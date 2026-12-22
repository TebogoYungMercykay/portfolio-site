import { Fragment } from "react";

/** A quiet, slash-separated line of technologies, in place of boxed chips. */
export default function StackLine({ items, label = "Built with" }: { items: string[]; label?: string }) {
  if (items.length === 0) return null;
  return (
    <p className="stack-line">
      <span className="sr-only">{label}: </span>
      {items.map((item, i) => (
        <Fragment key={item}>
          {/* Each item keeps its slash; the space between items is where lines may break. */}
          <span className="stack-item">
            {item}
            {i < items.length - 1 && (
              <span className="sep" aria-hidden="true">
                {" /"}
              </span>
            )}
          </span>{" "}
        </Fragment>
      ))}
    </p>
  );
}
