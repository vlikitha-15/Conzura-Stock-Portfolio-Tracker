import React from "react";

import Sidebar from "../components/Sidebar";

import TopGainers from "../components/market/TopGainers";
import TopLosers from "../components/market/TopLosers";
import MostActiveStocks from "../components/market/MostActiveStocks";

import SectorPerformance from "../components/market/SectorPerformance";
import MarketNews from "../components/market/MarketNews";
import MarketHeatmap from "../components/market/MarketHeatmap";

import "./Market.css";

function Market() {

  return (

    <div className="market-layout">

      <Sidebar />

      <div className="market-content">

        {/* Top Search */}

        <div className="market-topbar">

          <input
            type="text"
            placeholder="🔍 Search stocks, indices..."
            className="market-search"
          />

        </div>

        {/* Header */}

        <div className="market-header">

          <div>

            <h1>Market Overview</h1>

            <p>
              Track market movements,
              sector performance and
              top stocks.
            </p>

          </div>

        </div>

        {/* Index Cards */}

        <div className="market-cards">

          <div className="market-index-card green">

            <h4>NIFTY 50</h4>

            <h2>22,348.90</h2>

            <p>+248.25 (+1.12%)</p>

          </div>

          <div className="market-index-card green">

            <h4>SENSEX</h4>

            <h2>73,855.10</h2>

            <p>+624.35 (+0.85%)</p>

          </div>

          <div className="market-index-card green">

            <h4>BANK NIFTY</h4>

            <h2>48,425.50</h2>

            <p>+435.40 (+0.91%)</p>

          </div>

          <div className="market-index-card red">

            <h4>INDIA VIX</h4>

            <h2>12.45</h2>

            <p>-0.55 (-4.23%)</p>

          </div>

        </div>

        {/* Market Movers */}

        <div className="market-movers">

          <TopGainers />

          <TopLosers />

          <MostActiveStocks />

        </div>

        {/* Main Grid */}

        <div className="market-grid">

          {/* Left Side */}

          <div className="market-left">

            <SectorPerformance />

            <MarketNews />

          </div>

          {/* Right Side */}

          <div className="market-right">

            <MarketHeatmap />

          </div>

        </div>

      </div>

    </div>

  );
}

export default Market;