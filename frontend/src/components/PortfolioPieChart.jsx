import React from "react";

import {
 Chart as ChartJS,
 ArcElement,
 Tooltip,
 Legend
} from "chart.js";

import { Pie } from "react-chartjs-2";

ChartJS.register(
 ArcElement,
 Tooltip,
 Legend
);

const PortfolioPieChart = ({ stocks }) => {

 const data = {
   labels: stocks.map(
     stock => stock.symbol
   ),

   datasets: [
     {
       data: stocks.map(
         stock =>
         stock.currentPrice *
         stock.quantity
       ),

       backgroundColor: [
         "#3b82f6",
         "#22c55e",
         "#f59e0b",
         "#9333ea",
         "#ef4444"
       ]
     }
   ]
 };

 return (
   <div className="side-card">
     <h3>Portfolio Allocation</h3>
     <Pie data={data} />
   </div>
 );
};

export default PortfolioPieChart;