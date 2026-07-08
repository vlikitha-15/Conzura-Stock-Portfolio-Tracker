import React from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer
} from "recharts";

function ProfitBarChart({ stocks }) {
  const data = stocks.map((stock) => ({
    name: stock.symbol,
    profit:
      (Number(stock.current_price) -
       Number(stock.buy_price)) *
      Number(stock.quantity)
}));

  return (
    <ResponsiveContainer width="100%" height={300}>
      <BarChart data={data}>
        <XAxis dataKey="name" />
        <YAxis />
        <Tooltip />
        <Bar dataKey="profit" fill="#22c55e" />
      </BarChart>
    </ResponsiveContainer>
  );
}

export default ProfitBarChart;