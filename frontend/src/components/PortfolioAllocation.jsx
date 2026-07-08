import React from "react";

const PortfolioAllocation = ({ stocks }) => {

  const totalValue = stocks.reduce(
    (total, stock) =>
      total +
      stock.current_price * stock.quantity,
    0
  );

  return (
    <div className="allocation-card">

      <h2>📊 Portfolio Allocation</h2>

      {stocks.map((stock) => {

        const value =
          stock.current_price *
          stock.quantity;

        const percentage =
          totalValue > 0
            ? (
                (value / totalValue) *
                100
              ).toFixed(1)
            : 0;

        return (

          <div
            key={stock.id}
            className="allocation-item"
          >

            <div className="allocation-header">

              <span>
                {stock.symbol}
              </span>

              <span>
                {percentage}%
              </span>

            </div>

            <div className="allocation-bar">

              <div
                className="allocation-fill"
                style={{
                  width: `${percentage}%`
                }}
              />

            </div>

            <small>
              ₹{value.toLocaleString()}
            </small>

          </div>

        );
      })}

    </div>
  );
};

export default PortfolioAllocation;