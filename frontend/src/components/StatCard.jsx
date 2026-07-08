import React from "react";

const StatCard = ({
  title,
  value,
  color,
  bg
}) => {
  return (
    <div
      className="stat-card"
      style={{
        borderLeft: `5px solid ${color}`,
        background: bg || "#0f172a"
      }}
    >
      <h4>{title}</h4>
      <h2>{value}</h2>
    </div>
  );
};

export default StatCard;