import React from "react";

const TopLosers = () => {

  const losers = [
    {
      symbol: "SBIN",
      price: "812.45",
      change: "-19.45",
      percent: "-2.35%"
    },
    {
      symbol: "ICICIBANK",
      price: "1,142.30",
      change: "-14.30",
      percent: "-1.24%"
    },
    {
      symbol: "MARUTI",
      price: "12,245.00",
      change: "-112.30",
      percent: "-0.91%"
    },
    {
      symbol: "TITAN",
      price: "3,445.60",
      change: "-23.50",
      percent: "-0.68%"
    },
    {
      symbol: "ULTRACEMCO",
      price: "10,182.50",
      change: "-53.20",
      percent: "-0.52%"
    }
  ];

  return (
    <div className="market-table-card">

      <div className="market-card-header">

        <h3>Top Losers</h3>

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

          {losers.map((stock, index) => (

            <tr key={index}>

              <td>{stock.symbol}</td>

              <td>{stock.price}</td>

              <td className="loss-text">
                {stock.change}
              </td>

              <td className="loss-text">
                {stock.percent}
              </td>

            </tr>

          ))}

        </tbody>

      </table>

    </div>
  );
};

export default TopLosers;