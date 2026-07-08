import React from "react";

const data = [
  {
    stock:"TCS",
    percent:36
  },
  {
    stock:"HDFCBANK",
    percent:22
  },
  {
    stock:"RELIANCE",
    percent:20
  },
  {
    stock:"INFY",
    percent:16
  },
  {
    stock:"OTHERS",
    percent:6
  }
];

function HoldingsAllocationBars() {

  return (
    <div className="report-card">

      <h3>Allocation Breakdown</h3>

      {data.map((item,index)=>(

        <div
          key={index}
          className="allocation-row"
        >

          <div className="allocation-top">

            <span>{item.stock}</span>

            <span>{item.percent}%</span>

          </div>

          <div className="allocation-bar">

            <div
              className="allocation-fill"
              style={{
                width:`${item.percent}%`
              }}
            />

          </div>

        </div>

      ))}

    </div>
  );
}

export default HoldingsAllocationBars;