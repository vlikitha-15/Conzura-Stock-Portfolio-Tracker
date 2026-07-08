import React from "react";

function SectorPerformance() {
  const sectors = [
    { name: "Nifty IT", value: "+1.95%", width: "95%", type: "green" },
    { name: "Nifty Bank", value: "+1.42%", width: "78%", type: "green" },
    { name: "Nifty Auto", value: "+0.98%", width: "60%", type: "green" },
    { name: "Nifty FMCG", value: "+0.71%", width: "48%", type: "green" },
    { name: "Nifty Pharma", value: "+0.42%", width: "32%", type: "green" },
    { name: "Nifty Metal", value: "-0.15%", width: "20%", type: "red" },
    { name: "Nifty Realty", value: "-0.38%", width: "40%", type: "red" },
    { name: "Nifty PSU Bank", value: "-0.62%", width: "55%", type: "red" },
  ];

  return (
    <div className="market-card">
      <div className="card-header">
        <h3>Sector Performance</h3>
        <span>View All</span>
      </div>

      {sectors.map((sector, index) => (
        <div className="sector-row" key={index}>
          <div className="sector-top">
            <span>{sector.name}</span>
            <span
              className={
                sector.type === "green"
                  ? "green"
                  : "red"
              }
            >
              {sector.value}
            </span>
          </div>

          <div className="sector-bar">
            <div
              className={`sector-fill ${sector.type}`}
              style={{ width: sector.width }}
            ></div>
          </div>
        </div>
      ))}
    </div>
  );
}

export default SectorPerformance;