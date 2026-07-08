import React from "react";

const PortfolioTable = ({
  stocks,
  deleteStock,
  editStock
}) => {

  return (
    <div className="portfolio-table">
      <h2>My Portfolio</h2>

      <table>
        <thead>
          <tr>
            <th>Symbol</th>
            <th>Company</th>
            <th>Qty</th>
            <th>Buy Price</th>
            <th>Current Price</th>
            <th>P/L</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {stocks.map((stock) => {
            const profit =
              (stock.current_price - stock.buy_price) *
              stock.quantity;

            return (
              <tr key={stock.id}>
                <td>{stock.symbol}</td>
                <td>{stock.company}</td>
                <td>{stock.quantity}</td>
                <td>₹{stock.buy_price}</td>
                <td>₹{stock.current_price}</td>

                <td
                  style={{
                    color:
                      profit >= 0
                        ? "#22c55e"
                        : "#ef4444"
                  }}
                >
                  ₹{profit}
                </td>

                <td>
                  <button
                    className="edit-btn"
                    onClick={() => editStock(stock)}
                  >
                    Edit
                  </button>

                  <button
                    className="delete-btn"
                    onClick={() =>
                      deleteStock(stock.id)
                    }
                  >
                    Delete
                  </button>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
};

export default PortfolioTable;