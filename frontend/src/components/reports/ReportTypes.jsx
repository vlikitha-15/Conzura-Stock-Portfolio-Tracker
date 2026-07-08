import React from "react";

const ReportTypes = () => {

  const reports = [
    {
      title: "Portfolio Report",
      description: "Complete portfolio overview",
      icon: "📊"
    },
    {
      title: "Profit & Loss",
      description: "Gain/Loss analysis",
      icon: "💰"
    },
    {
      title: "Monthly Report",
      description: "Monthly performance summary",
      icon: "📅"
    },
    {
      title: "Tax Report",
      description: "Tax ready statements",
      icon: "📄"
    }
  ];

  return (
    <div className="report-types">

      {reports.map((report,index)=>(
        <div
          key={index}
          className="report-card"
        >
          <div className="report-icon">
            {report.icon}
          </div>

          <h3>{report.title}</h3>

          <p>{report.description}</p>

          <button>
            Generate
          </button>
        </div>
      ))}

    </div>
  );
};

export default ReportTypes;