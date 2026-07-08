import React from "react";

function MostActiveStocks() {
  const activeStocks = [
    {
      symbol: "RELIANCE",
      price: "2,856.40",
      volume: "2.45 Cr",
    },
    {
      symbol: "TCS",
      price: "4,152.80",
      volume: "1.98 Cr",
    },
    {
      symbol: "HDFCBANK",
      price: "1,678.90",
      volume: "1.76 Cr",
    },
    {
      symbol: "INFY",
      price: "1,512.35",
      volume: "1.28 Cr",
    },
    {
      symbol: "SBIN",
      price: "812.45",
      volume: "1.15 Cr",
    },
  ];

  return (
    <div className="market-card">
      <div className="card-header">
        <h3>Most Active Stocks</h3>
        <span>View All</span>
      </div>

      <table className="market-table">
        <thead>
          <tr>
            <th>Symbol</th>
            <th>LTP (₹)</th>
            <th>Volume</th>
          </tr>
        </thead>

        <tbody>
          {activeStocks.map((stock, index) => (
            <tr key={index}>
              <td>{stock.symbol}</td>
              <td>{stock.price}</td>
              <td>{stock.volume}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default MostActiveStocks;