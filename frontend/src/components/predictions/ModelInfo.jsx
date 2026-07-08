import React from "react";

const ModelInfo = () => {

  return (

    <div className="side-card">

      <h3>
        Model Information
      </h3>

      <p>
        Model Used:
        <strong>
          {" "}Conzura AI v2.0
        </strong>
      </p>

      <p>
        Algorithm:
        <strong>
          {" "}LSTM + XGBoost
        </strong>
      </p>

      <p>
        Data Points:
        <strong>
          {" "}2.5M+
        </strong>
      </p>

      <p>
        Last Trained:
        <strong>
          {" "}18 May 2024
        </strong>
      </p>

      <button
        className="filter-btn"
        style={{
          width:"100%",
          marginTop:"15px"
        }}
      >
        Learn More About AI →
      </button>

    </div>
  );
};

export default ModelInfo;