import React, { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

import Sidebar from "../components/Sidebar";
import "./Portfolio.css";

import AssetAllocationChart from "../components/AssetAllocationChart";
import PortfolioLineChart from "../components/PortfolioLineChart";

function Portfolio() {
  const navigate = useNavigate();

  const [searchTerm, setSearchTerm] = useState("");
  const [holdings, setHoldings] = useState([]);
  const [lastUpdated, setLastUpdated] = useState("");

  // ==========================
  // FETCH PORTFOLIO + LIVE PRICE
  // ==========================

  const fetchPortfolio = async () => {
    try {
      const response = await axios.get(
        "http://127.0.0.1:5000/stocks"
      );

      const stocks = response.data;

      const updatedStocks = await Promise.all(
        stocks.map(async (stock) => {
          try {
            const liveRes = await axios.get(
              `http://127.0.0.1:5000/live_price/${stock.symbol}`
            );

            return {
              id: stock.id,
              stock: stock.symbol,
              company: stock.company,
              quantity: stock.quantity,
              avgPrice: Number(stock.buy_price),
              currentPrice: Number(liveRes.data.price)
            };
          } catch {
            return {
              id: stock.id,
              stock: stock.symbol,
              company: stock.company,
              quantity: stock.quantity,
              avgPrice: Number(stock.buy_price),
              currentPrice: Number(stock.current_price)
            };
          }
        })
      );

      setHoldings(updatedStocks);
      localStorage.setItem(
  "portfolio",
  JSON.stringify(
    updatedStocks.map(stock => ({
      symbol: stock.stock,
      company: stock.company,
      quantity: stock.quantity,
      buyPrice: stock.avgPrice,
      currentPrice: stock.currentPrice,
      date: new Date()
        .toISOString()
        .split("T")[0]
    }))
  )
);

      setLastUpdated(
        new Date().toLocaleTimeString()
      );

    } catch (error) {
      console.log(error);
    }
  };

  // ==========================
  // AUTO REFRESH EVERY 5 SEC
  // ==========================

  useEffect(() => {
    fetchPortfolio();

    const interval = setInterval(() => {
      fetchPortfolio();
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  // ==========================
  // DELETE STOCK
  // ==========================

  const deleteStock = async (id) => {
    try {
      await axios.delete(
        `http://127.0.0.1:5000/delete_stock/${id}`
      );

      fetchPortfolio();
    } catch (error) {
      console.log(error);
    }
  };

  // ==========================
  // CALCULATIONS
  // ==========================

  const portfolioValue = holdings.reduce(
    (sum, item) =>
      sum + item.currentPrice * item.quantity,
    0
  );

  const totalInvested = holdings.reduce(
    (sum, item) =>
      sum + item.avgPrice * item.quantity,
    0
  );

  const totalProfit =
    portfolioValue - totalInvested;

  const todayChange =
    totalProfit * 0.06;

  const filteredHoldings =
    holdings.filter((item) =>
      item.stock
        .toLowerCase()
        .includes(searchTerm.toLowerCase())
    );

  return (
    <div className="portfolio-layout">
      <Sidebar />

      <div className="portfolio-content">

        <div className="top-search-bar">
          <input
            type="text"
            placeholder="🔍 Search stocks..."
            value={searchTerm}
            onChange={(e) =>
              setSearchTerm(e.target.value)
            }
          />
        </div>

        <div className="portfolio-header">

          <div>
            <h1>My Portfolio</h1>
            <p>
              Track and manage your investments
            </p>

            <p
              style={{
                color: "#22c55e",
                marginTop: "5px",
                fontSize: "13px"
              }}
            >
              🔴 Live Update Every 5 Seconds |
              Last Updated: {lastUpdated}
            </p>

          </div>

          <button
            className="add-stock-btn"
            onClick={() =>
              navigate("/addstock")
            }
          >
            + Add Stock
          </button>

        </div>

        {/* Summary Cards */}

        <div className="summary-cards">

          <div className="card blue">
            <h4>Total Portfolio Value</h4>
            <h2>
              ₹{portfolioValue.toLocaleString()}
            </h2>
          </div>

          <div className="card green">
            <h4>Total Invested</h4>
            <h2>
              ₹{totalInvested.toLocaleString()}
            </h2>
          </div>

          <div className="card purple">
            <h4>Total Profit / Loss</h4>
            <h2>
              ₹{totalProfit.toLocaleString()}
            </h2>
          </div>

          <div className="card orange">
            <h4>Today's Change</h4>
            <h2>
              ₹{todayChange.toFixed(0)}
            </h2>
          </div>

        </div>

        <div className="main-grid">

          <div className="left-section">

            <div className="table-section">

              <div className="table-header">

                <h2>
                  Portfolio Holdings
                </h2>

                <input
                  type="text"
                  placeholder="Search Stock..."
                  className="table-search"
                  value={searchTerm}
                  onChange={(e) =>
                    setSearchTerm(
                      e.target.value
                    )
                  }
                />

              </div>

              <table>

                <thead>
                  <tr>
                    <th>Stock</th>
                    <th>Company</th>
                    <th>Qty</th>
                    <th>Buy Price</th>
                    <th>Current Price</th>
                    <th>P/L</th>
                    <th>Action</th>
                  </tr>
                </thead>

                <tbody>

                  {filteredHoldings.map(
                    (item) => {

                      const profit =
                        (
                          (item.currentPrice -
                            item.avgPrice) *
                          item.quantity
                        ).toFixed(2);

                      return (
                        <tr key={item.id}>

                          <td>{item.stock}</td>

                          <td>{item.company}</td>

                          <td>{item.quantity}</td>

                          <td>
                            ₹{item.avgPrice}
                          </td>

                          <td
                            style={{
                              color: "#22c55e",
                              fontWeight: "600"
                            }}
                          >
                            ₹{item.currentPrice}
                          </td>

                          <td className="profit">
                            ₹{profit}
                          </td>

                          <td>

                            <button
                              className="delete-btn"
                              onClick={() =>
                                deleteStock(
                                  item.id
                                )
                              }
                            >
                              Delete
                            </button>

                          </td>

                        </tr>
                      );
                    }
                  )}

                </tbody>

              </table>

            </div>

            <div className="chart-card">
              <h2>
                Portfolio Value Over Time
              </h2>
              <PortfolioLineChart />
            </div>

          </div>

          <div className="right-section">

            <div className="summary-panel">

              <h2>
                Portfolio Summary
              </h2>

              <div className="summary-item">
                <span>Total Stocks</span>
                <strong>
                  {holdings.length}
                </strong>
              </div>

              <div className="summary-item">
                <span>Total Invested</span>
                <strong>
                  ₹{totalInvested.toLocaleString()}
                </strong>
              </div>

              <div className="summary-item">
                <span>Current Value</span>
                <strong>
                  ₹{portfolioValue.toLocaleString()}
                </strong>
              </div>

              <div className="summary-item">
                <span>Total Profit</span>
                <strong className="profit">
                  ₹{totalProfit.toLocaleString()}
                </strong>
              </div>

            </div>

            <div className="chart-card">
              <h2>
                Asset Allocation
              </h2>

              <AssetAllocationChart
                stocks={holdings}
              />

            </div>

          </div>

        </div>

      </div>
    </div>
  );
}

export default Portfolio;