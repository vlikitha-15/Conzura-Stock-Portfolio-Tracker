import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Tooltip,
  Legend
} from "chart.js";

import { Line } from "react-chartjs-2";

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Tooltip,
  Legend
);

function MarketChart() {

  const data = {
    labels: [
      "9AM",
      "10AM",
      "11AM",
      "12PM",
      "1PM",
      "2PM",
      "3PM"
    ],

    datasets: [
      {
        label: "Market Trend",
        data: [
          100,
          120,
          110,
          150,
          170,
          180,
          200
        ],

        borderColor: "#22c55e",
        backgroundColor: "#22c55e",
        tension: 0.4
      }
    ]
  };

  const options = {

    responsive: true,

    plugins: {
      legend: {
        display: false
      }
    },

    scales: {
      x: {
        ticks: {
          color: "#94a3b8"
        },
        grid: {
          color: "#1e293b"
        }
      },

      y: {
        ticks: {
          color: "#94a3b8"
        },
        grid: {
          color: "#1e293b"
        }
      }
    }
  };

  return (
    <div className="chart-card">

      <h2>Market Performance</h2>

      <Line
        data={data}
        options={options}
      />

    </div>
  );
}

export default MarketChart;