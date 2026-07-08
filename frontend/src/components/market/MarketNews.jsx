import React from "react";

function MarketNews() {
  const news = [
    {
      title:
        "Markets rally for third day; Nifty closes above 22,300",
      source: "Economic Times",
      time: "2 hours ago",
      image:
        "https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3"
    },
    {
      title:
        "RBI keeps repo rate unchanged; maintains stance",
      source: "Business Standard",
      time: "4 hours ago",
      image:
        "https://images.unsplash.com/photo-1559526324-593bc073d938"
    },
    {
      title:
        "IT stocks lead gains as US tech outlook improves",
      source: "Moneycontrol",
      time: "5 hours ago",
      image:
        "https://images.unsplash.com/photo-1520607162513-77705c0f0d4a"
    },
    {
      title:
        "Global markets trade mixed ahead of inflation data",
      source: "CNBC TV18",
      time: "6 hours ago",
      image:
        "https://images.unsplash.com/photo-1507679799987-c73779587ccf"
    }
  ];

  return (
    <div className="market-card">
      <div className="card-header">
        <h3>Market News</h3>
        <span>View All</span>
      </div>

      {news.map((item, index) => (
        <div className="news-item" key={index}>
          <img
            src={item.image}
            alt=""
            className="news-img"
          />

          <div className="news-content">
            <h4>{item.title}</h4>

            <div className="news-footer">
              <span>{item.source}</span>
              <span>{item.time}</span>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

export default MarketNews;