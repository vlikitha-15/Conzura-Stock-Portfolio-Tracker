import React, { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

import Sidebar from "../components/Sidebar";
import "./Watchlist.css";
import MarketChart from "../components/MarketChart";
import WatchlistPieChart
from "../components/WatchlistPieChart";
function Watchlist() {
  const navigate = useNavigate();

  const [stocks, setStocks] = useState([]);
  const [search, setSearch] = useState("");

  const fetchStocks = async () => {
    try {
      const response = await axios.get(
        "http://127.0.0.1:5000/stocks"
      );

      const dbStocks = response.data;

      const updatedStocks = await Promise.all(
        dbStocks.map(async (stock) => {
          try {
            const liveRes = await axios.get(
              `http://127.0.0.1:5000/live_price/${stock.symbol}`
            );

            return {
              ...stock,
              current_price: Number(
                liveRes.data.price
              ),
            };
          } catch {
            return stock;
          }
        })
      );

      setStocks(updatedStocks);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchStocks();

    const interval = setInterval(() => {
      fetchStocks();
    }, 5000);

    return () => clearInterval(interval);
  }, []);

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
  const [time,setTime]=useState("");

useEffect(()=>{

  const interval=setInterval(()=>{

    setTime(
      new Date().toLocaleTimeString()
    );

  },1000);

  return ()=>clearInterval(interval);

},[]);

  const filteredStocks = stocks.filter((stock) =>
    stock.symbol
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  const totalGain = stocks.reduce(
    (sum, stock) =>
      sum +
      (stock.current_price -
        stock.buy_price) *
        stock.quantity,
    0
  );

  const totalLoss = stocks
    .filter(
      (s) => s.current_price < s.buy_price
    )
    .reduce(
      (sum, stock) =>
        sum +
        (stock.buy_price -
          stock.current_price) *
          stock.quantity,
      0
    );

  const topGainers = [...stocks]
    .sort(
      (a, b) =>
        b.current_price -
        b.buy_price -
        (a.current_price -
          a.buy_price)
    )
    .slice(0, 5);

  const topLosers = [...stocks]
    .sort(
      (a, b) =>
        a.current_price -
        a.buy_price -
        (b.current_price -
          b.buy_price)
    )
    .slice(0, 5);

  return (
    <div className="watchlist-layout">
      <Sidebar />

      <div className="watchlist-content">

        <div className="watchlist-topbar">
          <input
            type="text"
            placeholder="🔍 Search stocks, symbols..."
            className="watchlist-search"
            value={search}
            onChange={(e) =>
              setSearch(e.target.value)
            }
          />
        </div>

        <div className="watchlist-header">
          <div>
            <h1>⭐ My Watchlist</h1>
            <p>
              Track your favorite stocks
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
        <div className="live-status">

  <div className="live-dot"></div>

  Live Market Data Refreshing Every 5 Seconds

</div>

        <div className="summary-cards">

          <div className="summary-card blue">
            <h4>Total Watchlist</h4>
            <h2>{stocks.length}</h2>
          </div>

          <div className="summary-card green">
            <h4>Total Gain</h4>
            <h2>
              ₹{totalGain.toFixed(2)}
            </h2>
          </div>

          <div className="summary-card purple">
            <h4>Total Loss</h4>
            <h2>
              ₹{totalLoss.toFixed(2)}
            </h2>
          </div>

          <div className="summary-card orange">
            <h4>Total Change</h4>
            <h2>
              ₹
              {(totalGain - totalLoss).toFixed(
                2
              )}
            </h2>
          </div>

        </div>
        <div className="live-clock">
  {time}
</div>
        <div className="side-card">

  <h2>
    Stock Allocation
  </h2>

  <WatchlistPieChart
    stocks={stocks}
  />

</div>
<div className="side-card">

  <h2>
    Latest Market News
  </h2>

  <div className="news-item">
    🚀 Reliance stock rises after strong quarterly earnings.
  </div>

  <div className="news-item">
    📈 Nifty reaches fresh all-time high.
  </div>

  <div className="news-item">
    💻 IT sector leads market gains.
  </div>

  <div className="news-item">
    🏦 Banking stocks see increased buying.
  </div>

</div>
        {/* MARKET OVERVIEW */}

<div className="market-overview">

  <div className="market-card">

    <h4>NIFTY 50</h4>

    <h2>24,850.60</h2>

    <span className="gain">
      +145.20 (+0.58%)
    </span>

  </div>

  <div className="market-card">

    <h4>SENSEX</h4>

    <h2>81,320.45</h2>

    <span className="gain">
      +420.50 (+0.52%)
    </span>

  </div>

  <div className="market-card">

    <h4>BANK NIFTY</h4>

    <h2>53,200.80</h2>

    <span className="loss">
      -120.35 (-0.23%)
    </span>

  </div>

  <div className="market-card">

    <h4>NIFTY IT</h4>

    <h2>42,550.90</h2>

    <span className="gain">
      +310.60 (+0.73%)
    </span>

  </div>

</div>

        <div className="watchlist-grid">

          <div className="watchlist-left">
            <MarketChart />
            <div className="table-card"></div>


            <div className="table-card">

              <h2>Watchlist Stocks</h2>

              <table>

                <thead>
                  <tr>
  <th>Symbol</th>
  <th>Company</th>
  <th>Price</th>
  <th>Qty</th>
  <th>Day Change</th>
  <th>Change %</th>
</tr>
                </thead>

                <tbody>

                  {filteredStocks.map(
                    (stock) => {

                      const change =
                        stock.current_price -
                        stock.buy_price;

                      const percent =
                        (
                          (change /
                            stock.buy_price) *
                          100
                        ).toFixed(2);

                      return (
                        <tr key={stock.id}>

                          <td>
  <span className="stock-badge">
    {stock.symbol}
  </span>
</td>

                          <td>
                            {stock.company}
                          </td>

                          <td className="live-price">
  ₹{stock.current_price}
</td>

                          <td>
                            {
                              stock.quantity
                            }
                          </td>

                          <td>

  <span
    className={
      change > 0
        ? "trend-up"
        : "trend-down"
    }
  >

    {change > 0 ? "▲" : "▼"}

    {percent}%

  </span>

</td>

                          <td
                            className={
                              change > 0
                                ? "gain"
                                : "loss"
                            }
                          >
                            {percent}%
                          </td>

                          <td>

                            <button
                              className="delete-btn"
                              onClick={() =>
                                deleteStock(
                                  stock.id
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

          </div>

          <div className="watchlist-right">

            <div className="side-card">
               <h2>Portfolio Snapshot</h2>
                <div className="snapshot">
                  <div>
      <span>Total Stocks</span>
      <strong>{stocks.length}</strong>
    </div>
                </div>
                <h2>Market Movers</h2>
                <div className="mover gain">
    TCS +4.3%
  </div>
  <div className="mover gain">
    INFY +3.7%
  </div>

  <div className="mover loss">
    HDFC -1.4%
  </div>

  <div className="mover gain">
    RELIANCE +2.9%
  </div>

              <h2>
                Watchlist Performance
              </h2>

              <h1 className="gain">
                +1.07%
              </h1>

              <p>
                Overall Change
              </p>

            </div>

            <div className="side-card">

              <h2>
                Top Gainers
              </h2>

              {topGainers.map(
                (stock) => (
                  <div
                    key={stock.id}
                    className="side-item"
                  >
                    <span>
                      {
                        stock.symbol
                      }
                    </span>

                    <span className="gain">
                      +
                      {(
                        stock.current_price -
                        stock.buy_price
                      ).toFixed(2)}
                    </span>
                  </div>
                )
              )}

            </div>

            <div className="side-card">

              <h2>
                Top Losers
              </h2>

              {topLosers.map(
                (stock) => (
                  <div
                    key={stock.id}
                    className="side-item"
                  >
                    <span>
                      {
                        stock.symbol
                      }
                    </span>

                    <span className="loss">
                      {(
                        stock.current_price -
                        stock.buy_price
                      ).toFixed(2)}
                    </span>
                  </div>
                )
              )}

            </div>
            <div className="side-card">

  <h2>Statistics</h2>

  <div className="stat-row">
    <span>Average Gain</span>
    <strong>+3.2%</strong>
  </div>

  <div className="stat-row">
    <span>Best Performer</span>
    <strong>TCS</strong>
  </div>

  <div className="stat-row">
    <span>Worst Performer</span>
    <strong>HDFC</strong>
  </div>

  <div className="stat-row">
    <span>Active Stocks</span>
    <strong>{stocks.length}</strong>
  </div>

</div>
<div className="side-card">

  <h2>Market Sentiment</h2>

  <div className="sentiment">

    <div className="bullish">
      🟢 Bullish
    </div>

    <div className="sentiment-bar">

      <div className="sentiment-fill"></div>

    </div>

    <p>
      78% Investors Positive
    </p>

  </div>

</div>

            <div className="side-card">

              <h2>
                Market News
              </h2>

              <div className="news-item">
                TCS beats earnings estimates
              </div>

              <div className="news-item">
                Reliance expands telecom
              </div>

              <div className="news-item">
                Infosys reports strong growth
              </div>
              <div className="watchlist-footer">

  <span>
    Conzura Stock Portfolio Tracker
  </span>

  <span>
    Last Updated Every 5 Seconds
  </span>

</div>

            </div>

          </div>

        </div>

      </div>
    </div>
    
  );
}

export default Watchlist;