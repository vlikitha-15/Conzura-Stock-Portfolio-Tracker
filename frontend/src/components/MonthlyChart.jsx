import React from "react";

import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend
} from "chart.js";

import { Line } from "react-chartjs-2";

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend
);

const MonthlyChart = () => {

  const data = {
    labels: [
      "Jan",
      "Feb",
      "Mar",
      "Apr",
      "May",
      "Jun"
    ],

    datasets: [
      {
        label: "Monthly Growth",
        data: [
          100000,
          150000,
          180000,
          200000,
          250000,
          300000
        ],

        borderColor: "#9333ea",
        backgroundColor: "#9333ea",
        tension: 0.4
      }
    ]
  };

  return (
    <div className="chart-card">
      <h3>Monthly Performance</h3>

      <Line data={data} />
    </div>
  );
};

export default MonthlyChart;