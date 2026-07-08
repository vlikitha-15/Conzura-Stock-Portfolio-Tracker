import React, { useState, useEffect } from "react";
import axios from "axios";

import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";
import StatCard from "../components/StatCard";
import PortfolioTable from "../components/PortfolioTable";
import RecommendationChart from "../components/RecommendationChart";
import TopGainers from "../components/TopGainers";
import TopLosers from "../components/TopLosers";
import AddStock from "../components/AddStock";


import ExportExcel from "../components/ExportExcel";
import ExportPDF from "../components/ExportPDF";
import PortfolioAllocation from "../components/PortfolioAllocation";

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

const Dashboard = () => {
  const username =
  localStorage.getItem("username");

const email =
  localStorage.getItem("email");

  const [stocks, setStocks] = useState([]);
const [search, setSearch] = useState("");
const [lastUpdated, setLastUpdated] = useState("");

const [portfolioHistory, setPortfolioHistory] = useState([
  {
    time: new Date().toLocaleTimeString(),
    value: 0
  }
]);

  // =========================
  // FETCH STOCKS FROM FLASK
  // =========================

  const fetchStocks = async () => {

  try {

    const response = await fetch(
      "http://127.0.0.1:5000/stocks"
    );

    const data = await response.json();

    const updatedStocks = await Promise.all(

      data.map(async (stock) => {

        try {

          const priceRes = await fetch(
            `http://127.0.0.1:5000/live_price/${stock.symbol}`
          );

          const priceData =
            await priceRes.json();

          return {
            ...stock,
            current_price:
              Number(priceData.price) ||
              Number(stock.current_price)
          };

        } catch (error) {

          return stock;

        }

      })

    );

    setStocks(updatedStocks);

    setLastUpdated(
      new Date().toLocaleTimeString()
    );

  } catch (error) {

    console.log(error);

  }

};
useEffect(() => {

  fetchStocks();

  const interval = setInterval(() => {

    fetchStocks();

  }, 5000); // Every 5 seconds

  return () => clearInterval(interval);

}, []);

  // =========================
  // CALCULATIONS
  // =========================

  const totalInvested = stocks.reduce(
    (total, stock) =>
      total +
      (stock.buy_price || 0) *
      (stock.quantity || 0),
    0
  );

  const portfolioValue = stocks.reduce(
    (total, stock) =>
      total +
      (stock.current_price || 0) *
      (stock.quantity || 0),
    0
  );

  const profitLoss =
    portfolioValue - totalInvested;

  const todayChange =
    profitLoss * 0.06;

  // =========================
  // ADD STOCK
  // =========================
   
   
   const addStock = async (stock) => {

  try {

    const response = await axios.post(
      "http://127.0.0.1:5000/add_stock",
      stock
    );

    if(response.data.success){

      setStocks(prev => [
        ...prev,
        {
          id: Date.now(),
          symbol: stock.symbol,
          company: stock.company,
          quantity: stock.quantity,
          buy_price: stock.buyPrice,
          current_price: stock.currentPrice
        }
      ]);

    }

  } catch(error){

    console.log(error);

  }

};

  // =========================
  // DELETE STOCK
  // =========================

  const deleteStock = async (id) => {
  try {
    await axios.delete(
      `http://127.0.0.1:5000/delete_stock/${id}`
    );

    fetchStocks();
  } catch (error) {
    console.log(error);
  }
};

  // =========================
  // EDIT STOCK
  // =========================

  const editStock = async (stock) => {
  const quantity = prompt(
    "Enter New Quantity",
    stock.quantity
  );

  if (!quantity) return;

  try {
    await axios.put(
      `http://127.0.0.1:5000/update_stock/${stock.id}`,
      {
        quantity: Number(quantity)
      }
    );

    fetchStocks();
  } catch (error) {
    console.log(error);
  }
};

  // =========================
  // SEARCH
  // =========================

  const filteredStocks =
    stocks.filter((stock) =>
      stock.symbol
        ?.toLowerCase()
        .includes(
          search.toLowerCase()
        )
    );

  // =========================
  // CHART DATA
  // =========================

  useEffect(() => {
  if (portfolioValue > 0) {
    setPortfolioHistory((prev) => {
      const updatedHistory = [
        ...prev,
        {
          time: new Date().toLocaleTimeString(),
          value: portfolioValue
        }
      ];

      // Keep only last 10 values
      if (updatedHistory.length > 10) {
        updatedHistory.shift();
      }

      return updatedHistory;
    });
  }
}, [portfolioValue]);

const data = {
  labels: portfolioHistory.map((item) => item.time),

  datasets: [
    {
      label: "Portfolio Value",
      data: portfolioHistory.map((item) => item.value),

      borderColor:
        profitLoss >= 0 ? "#22c55e" : "#ef4444",

      backgroundColor:
        profitLoss >= 0 ? "#22c55e" : "#ef4444",

      tension: 0.4,
      fill: false
    }
  ]
};

  const options = {

    responsive: true,
    maintainAspectRatio: false,

    plugins: {
      legend: {
        labels: {
          color: "#ffffff"
        }
      }
    },

    scales: {
      x: {
        ticks: {
          color: "#ffffff"
        },
        grid: {
          color: "#162038"
        }
      },

      y: {
        ticks: {
          color: "#ffffff"
        },
        grid: {
          color: "#162038"
        }
      }
    }
  };

  return (
  <div className="container">

    <Sidebar />

    <div className="main">

      <Navbar
  search={search}
  setSearch={setSearch}
/>

<div className="profile-header">
    

  <div className="profile-avatar">
    {username
      ? username.charAt(0).toUpperCase()
      : "U"}
  </div>

  <div>

    <h3>{username}</h3>

    <p>{email}</p>

  </div>

</div>




        {/* Cards */}

        <div className="cards">

          <StatCard
            title="Portfolio Value"
            value={`₹${portfolioValue.toLocaleString()}`}
            color="#2563eb"
          />

          <StatCard
            title="Total Invested"
            value={`₹${totalInvested.toLocaleString()}`}
            color="#22c55e"
          />

          <StatCard
            title="Profit / Loss"
            value={`₹${profitLoss.toLocaleString()}`}
            color="#9333ea"
          />

          <StatCard
            title="Today's Change"
            value={`₹${todayChange.toFixed(0)}`}
            color="#f59e0b"
          />

        </div>

        {/* Chart */}

        <div className="chart-box">

          <Line
            data={data}
            options={options}
          />

        </div>

        {/* Add Stock */}

        <AddStock addStock={addStock} />

        {/* Search */}

        <input
          type="text"
          className="stock-search"
          placeholder="Search Stock Symbol..."
          value={search}
          onChange={(e) =>
            setSearch(e.target.value)
          }
        />
        <p
  style={{
    color: "#94a3b8",
    fontSize: "12px",
    marginTop: "8px",
    marginBottom: "15px"
  }}
>
  🔴 Live Update Every 5 Seconds |
  Last Updated: {lastUpdated}
</p>

        {/* Layout */}

        <div className="bottom-layout">

          <div className="left-panel">

            <div className="export-section">

              <ExportExcel
                stocks={stocks}
              />

              <ExportPDF
                stocks={stocks}
              />

            </div>

            <PortfolioTable
              stocks={filteredStocks}
              deleteStock={deleteStock}
              editStock={editStock}
            />

          </div>

          <div className="right-panel">


            
            <PortfolioAllocation stocks={stocks} />

            

            

            <RecommendationChart />

            <TopGainers />

            <TopLosers />
           

          </div>

        </div>

      </div>

    </div>
  );
};

export default Dashboard;