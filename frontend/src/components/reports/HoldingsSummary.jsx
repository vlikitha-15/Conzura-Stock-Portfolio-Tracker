import React from "react";

const HoldingsSummary = () => {

  const holdings = [
    {
      symbol:"TCS",
      sector:"IT",
      shares:20,
      value:"₹83,056",
      pnl:"+₹4,850"
    },
    {
      symbol:"RELIANCE",
      sector:"Energy",
      shares:15,
      value:"₹42,846",
      pnl:"+₹2,350"
    },
    {
      symbol:"HDFCBANK",
      sector:"Banking",
      shares:30,
      value:"₹50,367",
      pnl:"+₹1,980"
    },
    {
      symbol:"INFY",
      sector:"IT",
      shares:25,
      value:"₹37,808",
      pnl:"-₹650"
    }
  ];

  return (

    <div className="holdings-card">

      <h2>
        Holdings Summary
      </h2>

      <table className="holdings-table">

        <thead>

          <tr>
            <th>Symbol</th>
            <th>Sector</th>
            <th>Shares</th>
            <th>Value</th>
            <th>P/L</th>
          </tr>

        </thead>

        <tbody>

          {holdings.map((item,index)=>(

            <tr key={index}>

              <td>{item.symbol}</td>

              <td>{item.sector}</td>

              <td>{item.shares}</td>

              <td>{item.value}</td>

              <td
                className={
                  item.pnl.includes("+")
                  ? "profit"
                  : "loss"
                }
              >
                {item.pnl}
              </td>

            </tr>

          ))}

        </tbody>

      </table>

    </div>
  );
};

export default HoldingsSummary;