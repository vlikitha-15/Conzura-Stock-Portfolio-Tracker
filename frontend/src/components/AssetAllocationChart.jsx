import React from "react";
import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  ResponsiveContainer,
  Legend
} from "recharts";

const data = [
  { name: "TCS", value: 36.2 },
  { name: "HDFCBANK", value: 21.9 },
  { name: "RELIANCE", value: 19.8 },
  { name: "INFY", value: 15.8 },
  { name: "ICICI", value: 6.3 },
];

const COLORS = [
  "#84cc16",
  "#ef4444",
  "#f59e0b",
  "#3b82f6",
  "#8b5cf6"
];

function AssetAllocationChart() {
  return (
    <ResponsiveContainer width="100%" height={280}>
      <PieChart>
        <Pie
          data={data}
          cx="50%"
          cy="50%"
          innerRadius={60}
          outerRadius={90}
          dataKey="value"
          label
        >
          {data.map((entry, index) => (
            <Cell
              key={index}
              fill={COLORS[index]}
            />
          ))}
        </Pie>

        <Tooltip />
        <Legend />
      </PieChart>
    </ResponsiveContainer>
  );
}

export default AssetAllocationChart;