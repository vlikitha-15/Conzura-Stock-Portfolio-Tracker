import React from "react";

const AIRecommendation = ({
  currentPrice,
  predictedPrice
}) => {

  let recommendation = "HOLD";

  if(predictedPrice > currentPrice){
    recommendation = "BUY";
  }

  if(predictedPrice < currentPrice){
    recommendation = "SELL";
  }

  return (

    <div className="ai-card">

      <h3>AI Recommendation</h3>

      <h2>{recommendation}</h2>

      <p>
        Current: ₹{currentPrice}
      </p>

      <p>
        Predicted: ₹{predictedPrice}
      </p>

    </div>

  );
};

export default AIRecommendation;