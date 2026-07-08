import React from "react";

const RecommendationChart = () => {

  return (

    <div className="side-card">

      <h3>
        Recommendation Distribution
      </h3>

      <div className="circle">
        25
      </div>

      <div style={{marginTop:"20px"}}>

        <p className="gain">
          ● Buy (40%)
        </p>

        <p style={{color:"#fbbf24"}}>
          ● Hold (36%)
        </p>

        <p className="loss">
          ● Sell (24%)
        </p>

      </div>

    </div>

  );
};

export default RecommendationChart;