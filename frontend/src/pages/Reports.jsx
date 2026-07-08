import React, { useState, useEffect } from "react";
import Sidebar from "../components/Sidebar";
import jsPDF from "jspdf";
import * as XLSX from "xlsx";
import { saveAs } from "file-saver";
import PortfolioPieChart from "../components/reports/PortfolioPieChart";
import ProfitBarChart from "../components/reports/ProfitBarChart";
import MonthlyLineChart from "../components/reports/MonthlyLineChart";
import {
  FaFilePdf,
  FaFileExcel,
  FaWallet,
  FaChartLine,
  FaCalendarAlt,
  FaFileInvoiceDollar
} from "react-icons/fa";

import "./Reports.css";
import axios from "axios";

function Reports() {
  const [activeReport, setActiveReport] =
  useState("portfolio");
  const [portfolioData, setPortfolioData] = useState([]);

  const [fromDate, setFromDate] = useState("2026-06-01");
const [toDate, setToDate] = useState("2026-06-30");



useEffect(() => {

    const fetchStocks = async () => {

        try {

            const response = await axios.get(
                "http://127.0.0.1:5000/stocks"
            );

            setPortfolioData(response.data);

        } catch (error) {

            console.log(error);

        }

    };

    fetchStocks();

}, []);

  const filteredPortfolio = portfolioData.filter((stock) => {

    if (!stock.created_at) return true;

    const stockDate = new Date(stock.created_at)
        .toISOString()
        .split("T")[0];

    return (
        stockDate >= fromDate &&
        stockDate <= toDate
    );
});

  const totalValue = filteredPortfolio.reduce(
    (sum, stock) =>
      sum +
      Number(stock.current_price || 0) *
        Number(stock.quantity || 0),
    0
  );

  const totalInvested = filteredPortfolio.reduce(
    (sum, stock) =>
      sum +
      Number(stock.buy_price || 0) *
        Number(stock.quantity || 0),
    0
  );

  const totalProfit = totalValue - totalInvested;

  const profitPercent =
    totalInvested > 0
      ? (
          (totalProfit / totalInvested) *
          100
        ).toFixed(2)
      : 0;
  console.log(filteredPortfolio);

  const exportPDF = () => {
    const doc = new jsPDF();

    doc.setFontSize(20);
    doc.text(
      "Conzura Stock Portfolio Report",
      20,
      20
    );

    doc.setFontSize(12);

    doc.text(
      `Portfolio Value: Rs ${totalValue.toLocaleString()}`,
      20,
      40
    );

    doc.text(
      `Total Invested: Rs ${totalInvested.toLocaleString()}`,
      20,
      55
    );

    doc.text(
      `Total Profit: Rs ${totalProfit.toLocaleString()}`,
      20,
      70
    );

    doc.text(
      `Profit Percentage: ${profitPercent}%`,
      20,
      85
    );

    doc.save(
      "Conzura_Portfolio_Report.pdf"
    );
  };

  const exportExcel = () => {
    const worksheet =
      XLSX.utils.json_to_sheet(
        filteredPortfolio
      );

    const workbook =
      XLSX.utils.book_new();

    XLSX.utils.book_append_sheet(
      workbook,
      worksheet,
      "Portfolio Report"
    );

    const excelBuffer =
      XLSX.write(workbook, {
        bookType: "xlsx",
        type: "array"
      });

    const fileData = new Blob(
      [excelBuffer],
      {
        type:
          "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
      }
    );

    saveAs(
      fileData,
      "Conzura_Portfolio_Report.xlsx"
    );
  };

  return (
    <div className="reports-layout">
      <Sidebar />

      <div className="reports-content">
        <div className="reports-header">
          <div>
            <h1>Reports</h1>

            <p>
              Analyze your portfolio
              performance and generate
              reports
            </p>
          </div>

          <div className="export-buttons">
            <button
              className="pdf-btn"
              onClick={exportPDF}
            >
              <FaFilePdf />
              Export PDF
            </button>

            <button
              className="excel-btn"
              onClick={exportExcel}
            >
              <FaFileExcel />
              Export Excel
            </button>
          </div>
        </div>

        <div className="report-types">
          <div
  className={`report-card ${
    activeReport === "portfolio"
      ? "active"
      : ""
  }`}
  onClick={() =>
    setActiveReport("portfolio")
  }
>
            <FaWallet />

            <div>
              <h4>Portfolio Report</h4>
              <p>
                Overall portfolio summary
              </p>
            </div>
          </div>

          <div
  className={`report-card ${
    activeReport === "profit"
      ? "active"
      : ""
  }`}
  onClick={() =>
    setActiveReport("profit")
  }
>
            <FaChartLine />

            <div>
              <h4>
                Profit & Loss Report
              </h4>

              <p>
                Detailed profit analysis
              </p>
            </div>
          </div>

          <div
  className={`report-card ${
    activeReport === "monthly"
      ? "active"
      : ""
  }`}
  onClick={() =>
    setActiveReport("monthly")
  }
>
            <FaCalendarAlt />

            <div>
              <h4>Monthly Report</h4>

              <p>
                Month-wise performance
              </p>
            </div>
          </div>

          <div
  className={`report-card ${
    activeReport === "tax"
      ? "active"
      : ""
  }`}
  onClick={() =>
    setActiveReport("tax")
  }
>
            <FaFileInvoiceDollar />

            <div>
              <h4>Tax Report</h4>

              <p>
                Capital gains summary
              </p>
            </div>
          </div>
        </div>

        <div className="date-filter-section">
          <input
            type="date"
            value={fromDate}
            onChange={(e) =>
              setFromDate(
                e.target.value
              )
            }
          />

          <span>to</span>

          <input
            type="date"
            value={toDate}
            onChange={(e) =>
              setToDate(
                e.target.value
              )
            }
          />
        </div>

        <div className="summary-grid">
          <div className="summary-card blue">
            <h4>
              Total Portfolio Value
            </h4>

            <h2>
              ₹
              {totalValue.toLocaleString()}
            </h2>

            <span>
              {profitPercent}%
            </span>
          </div>

          <div className="summary-card green">
            <h4>Total Invested</h4>

            <h2>
              ₹
              {totalInvested.toLocaleString()}
            </h2>
          </div>

          <div className="summary-card purple">
            <h4>
              Total Profit / Loss
            </h4>

            <h2>
              ₹
              {totalProfit.toLocaleString()}
            </h2>

            <span>
              {profitPercent}%
            </span>
          </div>

          <div className="summary-card orange">
            <h4>
              Total Holdings
            </h4>

            <h2>
              {
                filteredPortfolio.length
              }
            </h2>
          </div>
        </div>
        {activeReport === "portfolio" && (
  <h2>
    Portfolio Report
  </h2>
)}

{activeReport === "profit" && (
  <h2>
    Profit & Loss Report
  </h2>
)}

{activeReport === "monthly" && (
  <h2>
    Monthly Report
  </h2>
)}

{activeReport === "tax" && (
  <h2>
    Tax Report
  </h2>
)}
{activeReport === "portfolio" && (
  <>
    <div className="charts-grid">

      <div className="chart-card">
        <h3>Portfolio Allocation</h3>

        <PortfolioPieChart
          stocks={filteredPortfolio}
        />
      </div>

      <div className="chart-card">
        <h3>Profit Analysis</h3>

        <ProfitBarChart
          stocks={filteredPortfolio}
        />
      </div>

    </div>

    <div className="chart-card full-chart">
      <h3>Portfolio Growth</h3>

      <MonthlyLineChart
        stocks={filteredPortfolio}
      />
    </div>
  </>
)}

{activeReport === "profit" && (
  <div className="chart-card full-chart">
    <h3>Profit Analysis</h3>

    <ProfitBarChart
      stocks={filteredPortfolio}
    />
  </div>
)}

{activeReport === "monthly" && (
  <div className="chart-card full-chart">
    <h3>Monthly Performance</h3>

    <MonthlyLineChart
      stocks={filteredPortfolio}
    />
  </div>
)}

{activeReport === "tax" && (
  <div className="chart-card full-chart">
    <h3>Estimated Tax Overview</h3>

    <ProfitBarChart
      stocks={filteredPortfolio}
    />
  </div>
)}

        <div className="holdings-table">

  {activeReport === "portfolio" && (
    <>
      <h3>Portfolio Holdings</h3>

      <table>
        <thead>
          <tr>
            <th>Stock</th>
            <th>Qty</th>
            <th>Buy Price</th>
            <th>Current</th>
            <th>Value</th>
            <th>P/L</th>
          </tr>
        </thead>

        <tbody>
          {filteredPortfolio.length > 0 ? (
            filteredPortfolio.map(
              (stock, index) => {

                const value =
                  stock.quantity *
                  stock.current_price;

                const profit =
                  (stock.current_price -
                    stock.buy_price) *
                  stock.quantity;

                return (
                  <tr key={index}>
                    <td>{stock.symbol}</td>
                    <td>{stock.quantity}</td>
                    <td>₹{stock.buy_price}</td>
                    <td>
                      ₹{stock.current_price}
                    </td>
                    <td>
                      ₹{value.toLocaleString()}
                    </td>
                    <td
                      className={
                        profit >= 0
                          ? "profit"
                          : "loss"
                      }
                    >
                      ₹
                      {profit.toLocaleString()}
                    </td>
                  </tr>
                );
              }
            )
          ) : (
            <tr>
              <td colSpan="6">
                No portfolio data found
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </>
  )}

  {activeReport === "profit" && (
    <>
      <h3>Profit & Loss Report</h3>

      <table>
        <thead>
          <tr>
            <th>Stock</th>
            <th>Invested</th>
            <th>Current Value</th>
            <th>Profit/Loss</th>
          </tr>
        </thead>

        <tbody>
          {filteredPortfolio.map(
            (stock, index) => {

              const invested =
                Number(stock.buy_price || 0) *
                stock.quantity;

              const current =
                Number(stock.current_price || 0) *
                stock.quantity;

              const profit =
                current - invested;

              return (
                <tr key={index}>
                  <td>{stock.symbol}</td>
                  <td>
                    ₹
                    {invested.toLocaleString()}
                  </td>
                  <td>
                    ₹
                    {current.toLocaleString()}
                  </td>
                  <td
                    className={
                      profit >= 0
                        ? "profit"
                        : "loss"
                    }
                  >
                    ₹
                    {profit.toLocaleString()}
                  </td>
                </tr>
              );
            }
          )}
        </tbody>
      </table>
    </>
  )}

  {activeReport === "monthly" && (
    <>
      <h3>Monthly Performance</h3>

      <table>
        <thead>
          <tr>
            <th>Stock</th>
            <th>Date Added</th>
            <th>Value</th>
          </tr>
        </thead>

        <tbody>
          {filteredPortfolio.map(
            (stock, index) => (
              <tr key={index}>
                <td>{stock.symbol}</td>
                <td>
                  {stock.date ||
                    "N/A"}
                </td>
                <td>
                  ₹
                  {(
                    Number(stock.current_price || 0) *
                    stock.quantity
                  ).toLocaleString()}
                </td>
              </tr>
            )
          )}
        </tbody>
      </table>
    </>
  )}

  {activeReport === "tax" && (
    <>
      <h3>Capital Gains Tax Report</h3>

      <table>
        <thead>
          <tr>
            <th>Stock</th>
            <th>Profit</th>
            <th>Estimated Tax (15%)</th>
          </tr>
        </thead>

        <tbody>
          {filteredPortfolio.map(
            (stock, index) => {

              const profit =
                (Number(stock.current_price || 0) -
                  Number(stock.buy_price || 0)) *
                stock.quantity;

              const tax =
                profit > 0
                  ? profit * 0.15
                  : 0;

              return (
                <tr key={index}>
                  <td>{stock.symbol}</td>

                  <td
                    className={
                      profit >= 0
                        ? "profit"
                        : "loss"
                    }
                  >
                    ₹
                    {profit.toLocaleString()}
                  </td>

                  <td>
                    ₹
                    {tax.toLocaleString()}
                  </td>
                </tr>
              );
            }
          )}
        </tbody>
      </table>
    </>
  )}

</div>
      </div>
    </div>
  );
}

export default Reports;