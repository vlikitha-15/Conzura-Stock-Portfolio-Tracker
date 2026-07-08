import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";

const ExportPDF = ({ stocks }) => {

  const exportPDF = () => {

    const doc =
      new jsPDF();

    doc.text(
      "Conzura Portfolio Report",
      14,
      15
    );

    autoTable(doc,{
      head:[[
        "Symbol",
        "Company",
        "Qty",
        "Buy Price",
        "Current Price"
      ]],

      body:stocks.map(stock=>[
        stock.symbol,
        stock.company,
        stock.quantity,
        stock.buyPrice,
        stock.currentPrice
      ])
    });

    doc.save(
      "ConzuraPortfolio.pdf"
    );
  };

  return (
    <button
      className="pdf-btn"
      onClick={exportPDF}
    >
      Export PDF
    </button>
  );
};

export default ExportPDF;