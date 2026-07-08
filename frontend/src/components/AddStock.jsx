import React, { useState } from "react";
import axios from "axios";

const AddStock = ({ addStock }) => {

  const [formData, setFormData] = useState({
    symbol: "",
    company: "",
    quantity: "",
    buyPrice: "",
    currentPrice: ""
  });

  const handleChange = (e) => {

    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });

  };

  const handleSubmit = async (e) => {

    e.preventDefault();

    try {

      await axios.post(
        "http://127.0.0.1:5000/add_stock",
        formData
      );

      alert("Stock Added Successfully");

      addStock(formData);

      setFormData({
        symbol: "",
        company: "",
        quantity: "",
        buyPrice: "",
        currentPrice: ""
      });

    } catch (error) {

      console.log(error);

      alert("Failed to Add Stock");

    }
  };

  return (
    <div className="add-stock-card">

      <h2>Add Stock</h2>

      <form onSubmit={handleSubmit}>

        <input
          type="text"
          name="symbol"
          placeholder="Stock Symbol"
          value={formData.symbol}
          onChange={handleChange}
        />

        <input
          type="text"
          name="company"
          placeholder="Company Name"
          value={formData.company}
          onChange={handleChange}
        />

        <input
          type="number"
          name="quantity"
          placeholder="Quantity"
          value={formData.quantity}
          onChange={handleChange}
        />

        <input
          type="number"
          name="buyPrice"
          placeholder="Buy Price"
          value={formData.buyPrice}
          onChange={handleChange}
        />

        <input
          type="number"
          name="currentPrice"
          placeholder="Current Price"
          value={formData.currentPrice}
          onChange={handleChange}
        />

        <button type="submit">
          Add Stock
        </button>

      </form>

    </div>
  );
};

export default AddStock;