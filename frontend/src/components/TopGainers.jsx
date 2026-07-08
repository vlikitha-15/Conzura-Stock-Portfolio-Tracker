import React from "react";

const TopGainers = () => {

  const gainers = [
    {
      symbol: "TCS",
      price: "4,152.80",
      change: "+132.80",
      percent: "+3.25%"
    },
    {
      symbol: "HDFCBANK",
      price: "1,678.90",
      change: "+40.20",
      percent: "+2.45%"
    },
    {
      symbol: "RELIANCE",
      price: "2,856.40",
      change: "+52.40",
      percent: "+1.87%"
    },
    {
      symbol: "INFY",
      price: "1,512.35",
      change: "+27.65",
      percent: "+1.85%"
    },
    {
      symbol: "BAJFINANCE",
      price: "7,154.95",
      change: "+98.25",
      percent: "+1.39%"
    }
  ];

  return (
    <div className="market-table-card">

      <div className="market-card-header">
        <h3>Top Gainers</h3>
        <span>View All</span>
      </div>

      <table className="market-table">

        <thead>
          <tr>
            <th>Symbol</th>
            <th>LTP (₹)</th>
            <th>Change</th>
            <th>Change %</th>
          </tr>
        </thead>

        <tbody>

          {gainers.map((stock, index) => (

            <tr key={index}>

              <td>{stock.symbol}</td>

              <td>{stock.price}</td>

              <td className="gain-text">
                {stock.change}
              </td>

              <td className="gain-text">
                {stock.percent}
              </td>

            </tr>

          ))}

        </tbody>

      </table>

    </div>
  );
};

export default TopGainers;