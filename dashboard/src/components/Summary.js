import React from "react";
import { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";

const Summary = () => {
  const [allHoldings, setAllHoldings] = useState([]);
  const token = localStorage.getItem("token");
  useEffect(() => {
    axios
      .get("http://localhost:3002/allHoldings", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      })
      .then((res) => {
        setAllHoldings(res.data);
      });
  }, []);
  const totalInvestment = allHoldings.reduce(
    (sum, stock) => sum + stock.avg * stock.qty,
    0,
  );

  const currentValue = allHoldings.reduce(
    (sum, stock) => sum + stock.price * stock.qty,
    0,
  );

  const totalProfit = currentValue - totalInvestment;

  const totalReturn =
    totalInvestment > 0
      ? ((totalProfit / totalInvestment) * 100).toFixed(2)
      : 0;
  return (
    <>
      {/* Welcome */}
      <div className="d-flex justify-content-between align-items-center mb-4">
        <div>
          <h2 className="fw-bold">Welcome Back 👋</h2>
          <p className="text-muted mb-0">
            Here's an overview of your portfolio.
          </p>
        </div>

        <button className="btn btn-primary">Analyze Portfolio</button>
      </div>

      {/* Top Cards */}
      <div className="row g-3 mb-4">
        <div className="col-md-3">
          <div className="card shadow-sm border-0">
            <div className="card-body">
              <small className="text-muted">Portfolio Value</small>
              <h3>₹{currentValue.toFixed(2)}</h3>
            </div>
          </div>
        </div>

        <div className="col-md-3">
          <div className="card shadow-sm border-0">
            <div className="card-body">
              <small className="text-muted">Investment</small>
              <h3>₹{totalInvestment.toFixed(2)}</h3>
            </div>
          </div>
        </div>

        <div className="col-md-3">
          <div className="card shadow-sm border-0">
            <div className="card-body">
              <small className="text-muted">Overall P&L</small>
              <h3 className={totalProfit >= 0 ? "text-success" : "text-danger"}>
                ₹{totalProfit.toFixed(2)}
              </h3>
            </div>
          </div>
        </div>

        <div className="col-md-3">
          <div className="card shadow-sm border-0">
            <div className="card-body">
              <small className="text-muted">Available Margin</small>
              <h3>₹3,740</h3>
            </div>
          </div>
        </div>
      </div>

      {/* Portfolio & Margin */}
      <div className="row">
        <div className="col-md-6">
          <div className="card shadow-sm border-0 mb-4">
            <div className="card-header bg-white">
              <h5 className="mb-0">Portfolio Summary</h5>
            </div>

            <div className="card-body">
              <div className="d-flex justify-content-between mb-3">
                <span>Current Value</span>
                <strong>₹{currentValue.toFixed(2)}</strong>
              </div>

              <div className="d-flex justify-content-between mb-3">
                <span>Total Investment</span>
                <strong>₹{totalInvestment.toFixed(2)}</strong>
              </div>

              <div className="d-flex justify-content-between">
                <span>Total Return</span>
                <strong
                  className={totalProfit >= 0 ? "text-success" : "text-danger"}
                >
                  {totalReturn}%
                </strong>
              </div>
            </div>
          </div>
        </div>

        <div className="col-md-6">
          <div className="card shadow-sm border-0 mb-4">
            <div className="card-header bg-white">
              <h5 className="mb-0">Funds</h5>
            </div>

            <div className="card-body">
              <div className="d-flex justify-content-between mb-3">
                <span>Margin Available</span>
                <strong>₹3,740</strong>
              </div>

              <div className="d-flex justify-content-between mb-3">
                <span>Margin Used</span>
                <strong>₹0</strong>
              </div>

              <div className="d-flex justify-content-between">
                <span>Opening Balance</span>
                <strong>₹3,740</strong>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="card shadow-sm border-0">
        <div className="card-header bg-white">
          <h5 className="mb-0">Quick Actions</h5>
        </div>

        <div className="card-body">
          <button className="btn btn-success me-2">Buy Stocks</button>

          <button className="btn btn-danger me-2">Sell Stocks</button>

          <Link to="/portfolio" className="btn btn-success me-2">
            AI Portfolio Advisor
          </Link>
        </div>
      </div>
    </>
  );
};

export default Summary;
