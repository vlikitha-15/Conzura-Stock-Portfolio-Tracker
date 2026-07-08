import React from "react";

const ReportStats = () => {

  const stats = [
    {
      title:"Portfolio Value",
      value:"₹12,45,650",
      change:"+8.4%"
    },
    {
      title:"Total Profit",
      value:"₹1,82,400",
      change:"+12.5%"
    },
    {
      title:"Annual Return",
      value:"14.8%",
      change:"+2.1%"
    },
    {
      title:"Stocks Held",
      value:"18",
      change:"+3"
    }
  ];

  return (

    <div className="report-stats">

      {stats.map((stat,index)=>(

        <div
          key={index}
          className="stat-card"
        >

          <h4>{stat.title}</h4>

          <h2>{stat.value}</h2>

          <span>{stat.change}</span>

        </div>

      ))}

    </div>
  );
};

export default ReportStats;