import React from "react";

const PredictionTable = ({ data }) => {

  return (

    <div className="prediction-table-card">

      <div className="table-header">

        <h2>Stock Predictions</h2>

      </div>

      <table className="prediction-table">

        <thead>
          <tr>
            <th>#</th>
            <th>Symbol</th>
            <th>Company</th>
            <th>Current Price</th>
            <th>Predicted Price</th>
            <th>Change %</th>
            <th>Recommendation</th>
            <th>Confidence</th>
          </tr>
        </thead>

        <tbody>

          {data.map((stock, index) => {

            const change =
              (
                ((stock.predictedPrice -
                  stock.currentPrice) /
                  stock.currentPrice) *
                100
              ).toFixed(2);

            return (

              <tr key={stock.id}>

                <td>{index + 1}</td>

                <td>{stock.symbol}</td>

                <td>{stock.company}</td>

                <td>
                  ₹{stock.currentPrice}
                </td>

                <td>
                  ₹{stock.predictedPrice}
                </td>

                <td
                  className={
                    change > 0
                      ? "gain"
                      : "loss"
                  }
                >
                  {change > 0 ? "+" : ""}
                  {change}%
                </td>

                <td>

                  <span
                    className={
                      stock.recommendation === "Buy"
                        ? "buy"
                        : stock.recommendation === "Hold"
                        ? "hold"
                        : "sell"
                    }
                  >
                    {stock.recommendation}
                  </span>

                </td>

                <td>
                  {stock.confidence}%
                </td>

              </tr>

            );

          })}

        </tbody>

      </table>

    </div>

  );

};

export default PredictionTable;