import React, { useState } from "react";
import axios from "axios";
import "./AddStock.css";

function AddStock() {

  const [symbol, setSymbol] = useState("");
  const [company, setCompany] = useState("");
  const [quantity, setQuantity] = useState("");
  const [buyPrice, setBuyPrice] = useState("");
  const [currentPrice, setCurrentPrice] = useState("");

  const handleSubmit = async () => {

    try {

      await axios.post(
        "http://127.0.0.1:5000/add_stock",
        {
          symbol,
          company,
          quantity,
          buyPrice,
          currentPrice
        }
      );

      alert("Stock Added Successfully");

      setSymbol("");
      setCompany("");
      setQuantity("");
      setBuyPrice("");
      setCurrentPrice("");

    } catch (error) {

      alert("Failed To Add Stock");

    }
  };

  return (
    <div className="add-stock-container">

      <div className="add-stock-card">

        <h2>Add Stock</h2>

        <div className="stock-form">

          <input
            placeholder="Stock Symbol"
            value={symbol}
            onChange={(e) =>
              setSymbol(e.target.value)
            }
          />

          <input
            placeholder="Company Name"
            value={company}
            onChange={(e) =>
              setCompany(e.target.value)
            }
          />

          <input
            placeholder="Quantity"
            value={quantity}
            onChange={(e) =>
              setQuantity(e.target.value)
            }
          />

          <input
            placeholder="Buy Price"
            value={buyPrice}
            onChange={(e) =>
              setBuyPrice(e.target.value)
            }
          />

          <input
            placeholder="Current Price"
            value={currentPrice}
            onChange={(e) =>
              setCurrentPrice(e.target.value)
            }
          />

          <button onClick={handleSubmit}>
            Add Stock
          </button>

        </div>

      </div>

    </div>
  );
}

export default AddStock;