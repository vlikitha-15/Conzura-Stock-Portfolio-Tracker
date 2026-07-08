import React, {
  useState
} from "react";

import Sidebar from "../components/Sidebar";
import "./News.css";

function News() {

  const [search, setSearch] =
    useState("");

  const news = [

    {
      title:
        "TCS Reports Strong Q4 Results",
      category:
        "Technology",
      source:
        "Economic Times",
      time:
        "10 mins ago"
    },

    {
      title:
        "Reliance Shares Gain 3%",
      category:
        "Energy",
      source:
        "MoneyControl",
      time:
        "25 mins ago"
    },

    {
      title:
        "Infosys Wins New Global Deal",
      category:
        "IT Sector",
      source:
        "Business Today",
      time:
        "1 hour ago"
    },

    {
      title:
        "HDFC Bank Hits New High",
      category:
        "Banking",
      source:
        "LiveMint",
      time:
        "2 hours ago"
    },

    {
      title:
        "Sensex Surges 500 Points",
      category:
        "Market",
      source:
        "CNBC",
      time:
        "3 hours ago"
    }

  ];

  const filteredNews =
    news.filter((item) =>
      item.title
        .toLowerCase()
        .includes(
          search.toLowerCase()
        )
    );

  return (
    <div className="news-layout">

      <Sidebar />

      <div className="news-content">

        {/* SEARCH */}

        <div className="news-topbar">

          <input
            type="text"
            placeholder="🔍 Search News..."
            value={search}
            onChange={(e)=>
              setSearch(
                e.target.value
              )
            }
          />

        </div>

        {/* HEADER */}

        <div className="news-header">

          <h1>
            📰 Market News
          </h1>

          <p>
            Latest Stock Market
            Updates & Headlines
          </p>

        </div>

        {/* CARDS */}

        <div className="news-cards">

          <div className="news-card blue">
            <h4>
              Total News
            </h4>
            <h2>25</h2>
          </div>

          <div className="news-card green">
            <h4>
              Positive News
            </h4>
            <h2>18</h2>
          </div>

          <div className="news-card red">
            <h4>
              Negative News
            </h4>
            <h2>7</h2>
          </div>

          <div className="news-card orange">
            <h4>
              Market Sentiment
            </h4>
            <h2>Bullish</h2>
          </div>

        </div>

        {/* NEWS LIST */}

        <div className="news-list">

          {filteredNews.map(
            (item,index)=>(
              <div
                key={index}
                className="news-item"
              >

                <div>

                  <h3>
                    {item.title}
                  </h3>

                  <p>
                    {item.category}
                  </p>

                </div>

                <div className="news-meta">

                  <span>
                    {item.source}
                  </span>

                  <span>
                    {item.time}
                  </span>

                </div>

              </div>
            )
          )}

        </div>

      </div>

    </div>
  );
}

export default News;