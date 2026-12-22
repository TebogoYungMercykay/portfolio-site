import Link from "next/link";
import { Stat } from "@/types";

export default function StatStrip({ stats }: { stats: Stat[] }) {
  return (
    <div className="stats-band">
    <dl className="container stats">
      {stats.map((stat) => {
        const className = `stat${stat.tone === "warm" ? " is-warm" : ""}`;
        const body = (
          <>
            <dt>{stat.label}</dt>
            <dd className="stat-value">{stat.value}</dd>
            {stat.note && <dd className="stat-note">{stat.note}</dd>}
          </>
        );
        if (!stat.href) {
          return (
            <div key={stat.label} className={className}>
              {body}
            </div>
          );
        }
        const external = /^https?:\/\//.test(stat.href);
        return external ? (
          <a key={stat.label} href={stat.href} className={className} target="_blank" rel="noopener noreferrer">
            {body}
          </a>
        ) : (
          <Link key={stat.label} href={stat.href} className={className}>
            {body}
          </Link>
        );
      })}
    </dl>
    </div>
  );
}
