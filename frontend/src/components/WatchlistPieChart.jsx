import React from "react";
import { Pie } from "react-chartjs-2";

import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend
} from "chart.js";

ChartJS.register(
  ArcElement,
  Tooltip,
  Legend
);

function WatchlistPieChart({ stocks }) {

  const data = {
    labels: stocks.map(
      (stock) => stock.symbol
    ),

    datasets: [
      {
        data: stocks.map(
          (stock) =>
            stock.current_price *
            stock.quantity
        ),

        backgroundColor: [
          "#3b82f6",
          "#22c55e",
          "#f59e0b",
          "#ef4444",
          "#8b5cf6",
          "#06b6d4",
          "#ec4899",
          "#14b8a6"
        ],

        borderWidth: 1
      }
    ]
  };

  const options = {
    responsive: true,

    maintainAspectRatio: false,

    plugins: {
      legend: {
        position: "bottom",

        labels: {
          color: "#fff",
          font: {
            size: 11
          }
        }
      }
    }
  };

  return (
    <div
      style={{
        width: "250px",
        height: "250px",
        margin: "0 auto"
      }}
    >
      <Pie
        data={data}
        options={options}
      />
    </div>
  );
}

export default WatchlistPieChart;