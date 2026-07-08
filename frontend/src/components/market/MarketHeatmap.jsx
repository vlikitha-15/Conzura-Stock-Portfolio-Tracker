import React from "react";

function MarketHeatmap() {
  const sectors = [
    { name: "IT", value: "+1.95%", positive: true },
    { name: "BANKING", value: "+1.42%", positive: true },
    { name: "AUTO", value: "+0.98%", positive: true },

    { name: "FMCG", value: "+0.71%", positive: true },
    { name: "PHARMA", value: "+0.42%", positive: true },
    { name: "METAL", value: "-0.15%", positive: false },

    { name: "REALTY", value: "-0.38%", positive: false },
    { name: "PSU BANK", value: "-0.62%", positive: false },
    { name: "ENERGY", value: "-0.20%", positive: false },

    { name: "MEDIA", value: "+0.35%", positive: true },
    { name: "CONSUMPTION", value: "+0.28%", positive: true },
    { name: "INFRA", value: "-0.05%", positive: false }
  ];

  return (
    <div className="market-card">
      <div className="card-header">
        <h3>Market Heatmap</h3>
        <span>View All</span>
      </div>

      <div className="heatmap-grid">
        {sectors.map((sector, index) => (
          <div
            key={index}
            className={`heatmap-box ${
              sector.positive
                ? "heat-green"
                : "heat-red"
            }`}
          >
            <h4>{sector.name}</h4>
            <p>{sector.value}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default MarketHeatmap;