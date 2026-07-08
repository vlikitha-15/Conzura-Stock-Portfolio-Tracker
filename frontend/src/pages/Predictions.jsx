import React, { useState, useEffect } from "react";

import Sidebar from "../components/Sidebar";

import PredictionTable from "../components/predictions/PredictionTable";
import RecommendationChart from "../components/predictions/RecommendationChart";
import ConfidenceDistribution from "../components/predictions/ConfidenceDistribution";
import ModelInfo from "../components/predictions/ModelInfo";

import "./Predictions.css";

function Predictions() {

  const [searchTerm, setSearchTerm] = useState("");
  const [filter, setFilter] = useState("All");

  // Load saved stocks from localStorage
  const [predictions, setPredictions] = useState(() => {

    const savedStocks =
      localStorage.getItem("predictions");

    return savedStocks
      ? JSON.parse(savedStocks)
      : [
          {
            id: 1,
            symbol: "TCS",
            company: "Tata Consultancy Services",
            currentPrice: 4152,
            predictedPrice: 4458,
            recommendation: "Buy",
            confidence: 82
          },
          {
            id: 2,
            symbol: "INFY",
            company: "Infosys",
            currentPrice: 1512,
            predictedPrice: 1565,
            recommendation: "Hold",
            confidence: 65
          },
          {
            id: 3,
            symbol: "WIPRO",
            company: "Wipro",
            currentPrice: 456,
            predictedPrice: 432,
            recommendation: "Sell",
            confidence: 64
          }
        ];
  });

  // Save data whenever predictions change
  useEffect(() => {

    localStorage.setItem(
      "predictions",
      JSON.stringify(predictions)
    );

  }, [predictions]);

  // ==========================
  // SEARCH + FILTER
  // ==========================

  const filteredData = predictions.filter((stock) => {

    const searchMatch =

      stock.symbol
        .toLowerCase()
        .includes(searchTerm.toLowerCase()) ||

      stock.company
        .toLowerCase()
        .includes(searchTerm.toLowerCase());

    const filterMatch =

      filter === "All"
        ? true
        : stock.recommendation === filter;

    return searchMatch && filterMatch;

  });

  // ==========================
  // COUNTS
  // ==========================

  const buyCount = predictions.filter(
    stock => stock.recommendation === "Buy"
  ).length;

  const holdCount = predictions.filter(
    stock => stock.recommendation === "Hold"
  ).length;

  const sellCount = predictions.filter(
    stock => stock.recommendation === "Sell"
  ).length;

  // ==========================
  // ADD STOCK
  // ==========================

  const addStock = () => {

    const symbol =
      prompt("Enter Stock Symbol");

    if (!symbol) return;

    const company =
      prompt("Enter Company Name");

    if (!company) return;

    const currentPrice =
      Number(
        prompt("Enter Current Price")
      );

    if (!currentPrice) return;

    const predictedPrice =
      Number(
        prompt("Enter Predicted Price")
      );

    if (!predictedPrice) return;

    // AI Prediction Logic

    const changePercent =
      (
        (predictedPrice - currentPrice)
        / currentPrice
      ) * 100;

    let recommendation = "Hold";

    if (changePercent >= 5) {

      recommendation = "Buy";

    }

    else if (changePercent <= -5) {

      recommendation = "Sell";

    }

    const confidence =
      Math.min(
        95,
        Math.max(
          50,
          Math.round(
            50 +
            Math.abs(changePercent) * 3
          )
        )
      );

    const newStock = {

      id: Date.now(),

      symbol:
        symbol.toUpperCase(),

      company,

      currentPrice,

      predictedPrice,

      recommendation,

      confidence

    };

    setPredictions(prev => [
      ...prev,
      newStock
    ]);

  };

  return (

    <div className="predictions-layout">

      <Sidebar />

      <div className="predictions-content">

        {/* TOP BAR */}

        <div className="predictions-topbar">

          <input
            type="text"
            placeholder="🔍 Search predictions..."
            className="prediction-search"
            value={searchTerm}
            onChange={(e) =>
              setSearchTerm(
                e.target.value
              )
            }
          />

          <div className="topbar-right">

            <select
              value={filter}
              onChange={(e) =>
                setFilter(
                  e.target.value
                )
              }
              className="prediction-filter"
            >

              <option value="All">
                All
              </option>

              <option value="Buy">
                Buy
              </option>

              <option value="Hold">
                Hold
              </option>

              <option value="Sell">
                Sell
              </option>

            </select>

            <button
              className="add-stock-btn"
              onClick={addStock}
            >
              + Add Stock
            </button>

          </div>

        </div>

        {/* HEADER */}

        <div className="predictions-header">

          <h1>
            📈 AI Predictions
          </h1>

          <p>
            AI powered stock price
            predictions and
            recommendations
          </p>

        </div>

        {/* SUMMARY */}

        <div className="prediction-cards">

          <div className="prediction-card blue">

            <h4>
              Total Predictions
            </h4>

            <h2>
              {predictions.length}
            </h2>

            <p>
              Stocks analyzed
            </p>

          </div>

          <div className="prediction-card green">

            <h4>
              Buy Recommendations
            </h4>

            <h2>
              {buyCount}
            </h2>

            <p>
              Strong Buy Signals
            </p>

          </div>

          <div className="prediction-card yellow">

            <h4>
              Hold Recommendations
            </h4>

            <h2>
              {holdCount}
            </h2>

            <p>
              Neutral Signals
            </p>

          </div>

          <div className="prediction-card red">

            <h4>
              Sell Recommendations
            </h4>

            <h2>
              {sellCount}
            </h2>

            <p>
              Weak Signals
            </p>

          </div>

        </div>

        {/* MAIN GRID */}

        <div className="prediction-grid">

          <div className="prediction-left">

            <PredictionTable
              data={filteredData}
            />

          </div>

          <div className="prediction-right">

            <RecommendationChart
              predictions={predictions}
            />

            <ConfidenceDistribution
              predictions={predictions}
            />

            <ModelInfo />

          </div>

        </div>

        {/* FOOTER */}

        <div className="market-footer">

          © 2026 Conzura Technologies
          Pvt. Ltd.
          All Rights Reserved.

        </div>

      </div>

    </div>

  );

}

export default Predictions;