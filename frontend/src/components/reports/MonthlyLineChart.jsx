import React from "react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer
} from "recharts";

function MonthlyLineChart({ stocks }) {

  const data = stocks.map((stock, index) => ({
    month: stock.created_at
      ? new Date(stock.created_at).toLocaleDateString()
      : `Month ${index + 1}`,

    value:
      Number(stock.current_price) *
      Number(stock.quantity)
}));

  return (
    <ResponsiveContainer
      width="100%"
      height={300}
    >
      <LineChart data={data}>
        <XAxis dataKey="month" />
        <YAxis />
        <Tooltip />

        <Line
          type="monotone"
          dataKey="value"
          stroke="#3b82f6"
        />
      </LineChart>
    </ResponsiveContainer>
  );
}

export default MonthlyLineChart;