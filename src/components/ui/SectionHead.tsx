import type { ReactNode } from "react";
import StepPath from "@/components/ui/StepPath";

interface SectionHeadProps {
  index?: string;
  eyebrow: string;
  title: ReactNode;
  lede?: ReactNode;
  as?: "h1" | "h2";
  id?: string;
}

/** Eyebrow above a display heading and an optional lede. */
export default function SectionHead({ index, eyebrow, title, lede, as = "h2", id }: SectionHeadProps) {
  const Heading = as;
  return (
    <div className="section-head">
      {index ? <StepPath index={index} name={eyebrow} /> : <p className="eyebrow">{eyebrow}</p>}
      <Heading id={id} className={as === "h1" ? "display-1" : "display-2"}>
        {title}
      </Heading>
      {lede && <p className="lede">{lede}</p>}
    </div>
  );
}
