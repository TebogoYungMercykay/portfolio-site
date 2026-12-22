import { monthly2026, CRYSTALFORGE_START, crystalforgeShort } from "@/data";
import BarChart from "./BarChart";

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const fmt = (n: number) => n.toLocaleString("en-US");

export default function MonthlyChart() {
  const cfIndex = Number(CRYSTALFORGE_START.split("-")[1]) - 1;
  // Label the three busiest months directly; the rest show on hover and in the table.
  const peaks = [...monthly2026]
    .map((value, i) => ({ value, i }))
    .sort((a, b) => b.value - a.value)
    .slice(0, 3)
    .map((p) => p.i);

  const bars = monthly2026.map((value, i) => ({
    key: `m2026-${i}`,
    label: MONTHS[i],
    shortLabel: MONTHS[i][0],
    value,
    showValue: peaks.includes(i),
    tip: `${MONTHS[i]} 2026 · ${fmt(value)}`,
  }));

  return (
    <div className="card chart-card mt-8">
      <p className="eyebrow mb-4">2026, month by month</p>
      <BarChart
        title="GitHub contributions per month in 2026"
        desc={monthly2026.map((v, i) => `${MONTHS[i]}: ${fmt(v)}`).join("; ")}
        bars={bars}
        ticks={[0, 500, 1000, 1500, 2000]}
        width={720}
        height={340}
        barWidth={28}
        spans={[
          { label: "Honours · Feb–Nov", from: 1, to: 10 },
          { label: `CrystalForge · ${crystalforgeShort} →`, from: cfIndex, to: 11, openEnd: true },
        ]}
      />
      <details className="data-table">
        <summary>View as table</summary>
        <table className="table">
          <thead>
            <tr>
              <th scope="col">Month</th>
              <th scope="col">Contributions</th>
            </tr>
          </thead>
          <tbody>
            {monthly2026.map((v, i) => (
              <tr key={MONTHS[i]}>
                <td>{MONTHS[i]}</td>
                <td className="num">{fmt(v)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </details>
      <p className="fine mt-3">March was the busiest month. Contributions are counted to 22 December.</p>
    </div>
  );
}
