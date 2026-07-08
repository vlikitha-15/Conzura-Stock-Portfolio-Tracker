import React from "react";

const ConfidenceDistribution = () => {

  return (

    <div className="side-card">

      <h3>
        Confidence Distribution
      </h3>

      <p>
        High (70-100%)
      </p>

      <div className="bar green-bar"></div>

      <p>
        Medium (40-69%)
      </p>

      <div className="bar yellow-bar"></div>

      <p>
        Low (0-39%)
      </p>

      <div className="bar red-bar"></div>

    </div>

  );
};

export default ConfidenceDistribution;