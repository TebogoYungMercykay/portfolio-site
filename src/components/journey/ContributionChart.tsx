import { journeySpan, yearlyContributions, totalContributions, journeyYears, COUNTED_ON } from "@/data";
import BarChart from "./BarChart";

const fmt = (n: number) => n.toLocaleString("en-US");

export default function ContributionChart() {
  const peak = Math.max(...yearlyContributions.map((y) => y.count));
  const breakdowns = Object.fromEntries(journeyYears.map((y) => [y.year, y.breakdown]));

  const bars = yearlyContributions.map((y) => ({
    key: `y${y.year}`,
    label: String(y.year),
    sub: y.partial,
    value: y.count,
    warm: y.count === peak,
    showValue: true,
    callout: y.count === peak ? "#4 in South Africa" : undefined,
    tip: breakdowns[y.year] ?? `${fmt(y.count)} contributions`,
  }));

  return (
    <>
      <BarChart
        title={`GitHub contributions per year, ${journeySpan.first} to ${journeySpan.last}`}
        desc={yearlyContributions.map((y) => `${y.year}: ${fmt(y.count)}${y.partial ? ` (${y.partial})` : ""}`).join("; ")}
        bars={bars}
        ticks={[0, 2500, 5000, 7500, 10000]}
        barWidth={56}
      />
      <details className="data-table">
        <summary>View as table</summary>
        <table className="table">
          <thead>
            <tr>
              <th scope="col">Year</th>
              <th scope="col">Contributions</th>
              <th scope="col">Notes</th>
            </tr>
          </thead>
          <tbody>
            {yearlyContributions.map((y) => (
              <tr key={y.year}>
                <td className="num">{y.year}</td>
                <td className="num">{fmt(y.count)}</td>
                <td>{[breakdowns[y.year], y.partial].filter(Boolean).join(" · ") || "—"}</td>
              </tr>
            ))}
            <tr>
              <td>
                <strong>Total</strong>
              </td>
              <td className="num">
                <strong>{fmt(totalContributions)}</strong>
              </td>
              <td>to {COUNTED_ON}</td>
            </tr>
          </tbody>
        </table>
      </details>
      <p className="fine mt-3">
        Source: GitHub contribution calendar, including private contributions. 2026 is counted to {COUNTED_ON}.
      </p>
    </>
  );
}
