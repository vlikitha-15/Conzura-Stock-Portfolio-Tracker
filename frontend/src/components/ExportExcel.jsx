import * as XLSX from "xlsx";
import { saveAs } from "file-saver";

const ExportExcel = ({ stocks }) => {

  const exportToExcel = () => {

    const worksheet =
      XLSX.utils.json_to_sheet(stocks);

    const workbook =
      XLSX.utils.book_new();

    XLSX.utils.book_append_sheet(
      workbook,
      worksheet,
      "Portfolio"
    );

    const excelBuffer =
      XLSX.write(
        workbook,
        {
          bookType: "xlsx",
          type: "array"
        }
      );

    const file =
      new Blob(
        [excelBuffer],
        {
          type:
          "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
        }
      );

    saveAs(
      file,
      "ConzuraPortfolio.xlsx"
    );
  };

  return (
    <button
      className="excel-btn"
      onClick={exportToExcel}
    >
      Export Excel
    </button>
  );
};

export default ExportExcel;