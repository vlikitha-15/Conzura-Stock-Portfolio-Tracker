import React from "react";

import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip
} from "recharts";

const PortfolioPerformance = () => {

  const data = [
    { month:"Jan", value:850000 },
    { month:"Feb", value:910000 },
    { month:"Mar", value:970000 },
    { month:"Apr", value:1020000 },
    { month:"May", value:1120000 },
    { month:"Jun", value:1245650 }
  ];

  return (

    <div className="chart-card">

      <h2>
        Portfolio Performance
      </h2>

      <ResponsiveContainer
        width="100%"
        height={320}
      >

        <LineChart data={data}>

          <CartesianGrid strokeDasharray="3 3"/>

          <XAxis dataKey="month"/>

          <YAxis/>

          <Tooltip/>

          <Line
            type="monotone"
            dataKey="value"
            stroke="#3b82f6"
            strokeWidth={3}
          />

        </LineChart>

      </ResponsiveContainer>

    </div>
  );
};

export default PortfolioPerformance;