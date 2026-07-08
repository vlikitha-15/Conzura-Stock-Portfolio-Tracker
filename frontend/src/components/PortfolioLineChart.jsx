import React from "react";

import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer
} from "recharts";

const data = [
  { month: "Apr", value: 320000 },
  { month: "May", value: 380000 },
  { month: "Jun", value: 350000 },
  { month: "Jul", value: 410000 },
  { month: "Aug", value: 430000 },
  { month: "Sep", value: 458230 }
];

function PortfolioLineChart() {
  return (
    <ResponsiveContainer
      width="100%"
      height={300}
    >
      <LineChart data={data}>

        <CartesianGrid
          strokeDasharray="3 3"
          stroke="#334155"
        />

        <XAxis
          dataKey="month"
          stroke="#94a3b8"
        />

        <YAxis
          stroke="#94a3b8"
        />

        <Tooltip />

        <Line
          type="monotone"
          dataKey="value"
          stroke="#3b82f6"
          strokeWidth={3}
        />

      </LineChart>
    </ResponsiveContainer>
  );
}

export default PortfolioLineChart;