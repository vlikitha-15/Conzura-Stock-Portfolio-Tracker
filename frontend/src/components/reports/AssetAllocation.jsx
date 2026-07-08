import React from "react";

import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  ResponsiveContainer
} from "recharts";

const AssetAllocation = () => {

  const data = [
    { name:"IT", value:40 },
    { name:"Banking", value:25 },
    { name:"Energy", value:20 },
    { name:"Auto", value:15 }
  ];

  const COLORS = [
    "#3b82f6",
    "#10b981",
    "#f59e0b",
    "#ef4444"
  ];

  return (

    <div className="chart-card">

      <h2>
        Asset Allocation
      </h2>

      <ResponsiveContainer
        width="100%"
        height={320}
      >

        <PieChart>

          <Pie
            data={data}
            dataKey="value"
            cx="50%"
            cy="50%"
            outerRadius={100}
            label
          >

            {data.map((entry,index)=>(
              <Cell
                key={index}
                fill={COLORS[index]}
              />
            ))}

          </Pie>

          <Tooltip/>

        </PieChart>

      </ResponsiveContainer>

    </div>
  );
};

export default AssetAllocation;