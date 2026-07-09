// src/components/dashboard/StatisticsChart.tsx
import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ReferenceArea,
} from "recharts";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faChevronLeft, faChevronRight } from "@fortawesome/free-solid-svg-icons";
import { monthlyStats } from "../../data/Dashboarddata";

const COLOR_AVERAGE = "#3b6cf0";
const COLOR_EXAMS = "#2bbf8a";

function LegendDot({ color, label }: { color: string; label: string }) {
  return (
    <div className="d-flex align-items-center gap-2">
      <span className="rounded-circle" style={{ width: "8px", height: "8px", background: color }} />
      <span className="text-secondary" style={{ fontSize: "12px" }}>
        {label}
      </span>
    </div>
  );
}

// Small custom tooltip so it matches the app's rounded, soft-shadow style
// instead of recharts' plain default box.
function CustomTooltip({ active, payload, label }: any) {
  if (!active || !payload || payload.length === 0) return null;

  return (
    <div
      className="bg-dark text-white rounded-3 px-3 py-2 shadow"
      style={{ fontSize: "12px" }}
    >
      <div className="fw-semibold mb-1">{label}</div>

      {payload.map((entry: any) => (
        <div
          key={String(entry.dataKey)}
          style={{ color: entry.color }}
        >
          {entry.name}: {entry.value}
        </div>
      ))}
    </div>
  );
}

export default function StatisticsChart() {
  return (
    <div className="bg-white rounded-4 p-4 h-100">
      <div className="d-flex align-items-center justify-content-between mb-3">
        <h2 className="fs-6 fw-bold text-dark mb-0">Statistic</h2>
        <div className="d-flex align-items-center gap-3 text-secondary" style={{ fontSize: "12.5px" }}>
          <FontAwesomeIcon icon={faChevronLeft} role="button" />
          <span>Aug 2021</span>
          <FontAwesomeIcon icon={faChevronRight} role="button" />
        </div>
      </div>

      <div className="d-flex align-items-center justify-content-between mb-2 flex-wrap gap-2">
        <span className="fw-semibold text-dark" style={{ fontSize: "13px" }}>
          Progress score
        </span>
        <div className="d-flex gap-3">
          <LegendDot color={COLOR_AVERAGE} label="Average grade" />
          <LegendDot color={COLOR_EXAMS} label="Exams" />
        </div>
      </div>

      <ResponsiveContainer width="100%" height={230}>
        <LineChart data={monthlyStats} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
          <CartesianGrid vertical={false} stroke="#eef0f3" />
          <XAxis
            dataKey="month"
            axisLine={false}
            tickLine={false}
            tick={{ fill: "#8a94a6", fontSize: 11 }}
          />
          <YAxis hide domain={["dataMin - 10", "dataMax + 10"]} />
          <Tooltip content={<CustomTooltip />} cursor={{ stroke: "#d8dce3", strokeWidth: 1 }} />

          {/* Soft grey band highlighting August, like the reference design */}
          <ReferenceArea x1="Jul" x2="Sep" fill="#e9ebef" fillOpacity={0.6} />

          <Line
            type="monotone"
            dataKey="averageGrade"
            name="Average grade"
            stroke={COLOR_AVERAGE}
            strokeWidth={2.5}
            dot={false}
            activeDot={{ r: 5, style: { cursor: "pointer" } }}
          />
          <Line
            type="monotone"
            dataKey="exams"
            name="Exams"
            stroke={COLOR_EXAMS}
            strokeWidth={2.5}
            dot={false}
            activeDot={{ r: 5, style: { cursor: "pointer" } }}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}