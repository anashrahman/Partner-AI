import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { updateFinance } from "../services/api";
import "../styles/BusinessData.css";

function BusinessData() {
    const navigate = useNavigate();
  const [form, setForm] = useState({
    revenue: "",
    expenses: "",
    sales: "",
    customers: "",
    employees: "",
    products: "",
  });

  function handleChange(
    e: React.ChangeEvent<HTMLInputElement>
  ) {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  }

  async function handleSubmit(
    e: React.FormEvent
) {
    e.preventDefault();

    try {
        const businessId = Number(localStorage.getItem("businessId"));

        if (!businessId) {
            alert("No business selected.");
            return;
        }

        await updateFinance(businessId, {
            month: "July",
            year: 2026,
            revenue: Number(form.revenue),
            expense: Number(form.expenses),
        });

        alert("✅ Finance data saved successfully.");

        navigate("/dashboard");

    } catch (error) {
        console.error(error);
        alert("❌ Failed to save finance data.");
    }
}

  return (
    <div className="business-data-container">
      <div className="business-data-card">
        <h1>📊 Business Data</h1>

        <p>
          Enter your latest business information so Partner AI can generate
          accurate analysis and recommendations.
        </p>

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Monthly Revenue</label>
            <input
              type="number"
              name="revenue"
              placeholder="e.g. 500000"
              value={form.revenue}
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label>Monthly Expenses</label>
            <input
              type="number"
              name="expenses"
              placeholder="e.g. 320000"
              value={form.expenses}
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label>Monthly Sales</label>
            <input
              type="number"
              name="sales"
              placeholder="e.g. 180"
              value={form.sales}
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label>Total Customers</label>
            <input
              type="number"
              name="customers"
              placeholder="e.g. 450"
              value={form.customers}
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label>Total Employees</label>
            <input
              type="number"
              name="employees"
              placeholder="e.g. 12"
              value={form.employees}
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label>Total Products / Services</label>
            <input
              type="number"
              name="products"
              placeholder="e.g. 25"
              value={form.products}
              onChange={handleChange}
            />
          </div>

          <button
            type="submit"
            className="save-btn"
          >
            Save Business Data
          </button>
        </form>
      </div>
    </div>
  );
}

export default BusinessData;