import React from "react";
import { Doughnut } from "react-chartjs-2";
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from "chart.js";

ChartJS.register(ArcElement, Tooltip, Legend);

const RecommendationChart = () => {
  const data = {
    labels: ["Buy", "Hold", "Sell"],
    datasets: [
      {
        data: [4, 4, 2],
        backgroundColor: [
          "#22c55e",
          "#f59e0b",
          "#ef4444"
        ]
      }
    ]
  };

  return (
    <div className="recommend-card">
      <h3>AI Recommendation</h3>

      <Doughnut data={data} />

      <div className="recommend-list">
        <p>🟢 Buy - 4 Stocks</p>
        <p>🟡 Hold - 4 Stocks</p>
        <p>🔴 Sell - 2 Stocks</p>
      </div>
    </div>
  );
};

export default RecommendationChart;