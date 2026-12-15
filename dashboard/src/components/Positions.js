import React, { useState, useEffect } from "react";
import axios from "axios";
import { positions } from "../data/data";
const Positions = () => {
  const [allPositions, setAllPositions] = useState([]);
  const token = localStorage.getItem("token");
  useEffect(() => {
    axios
      .get("http://localhost:3002/allPositions", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      })
      .then((res) => {
        setAllPositions(res.data);
      })
      .catch((error) => {
        console.log("Error fetching position", error);
      });
  }, []);
  const totalInvestment = allPositions.reduce(
    (sum, stock) => sum + stock.avg * stock.qty,
    0,
  );

  const currentValue = allPositions.reduce(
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
      {/* Header */}
      <div className="d-flex justify-content-between align-items-center mb-4">
        <div>
          <h3 className="fw-bold">Positions</h3>
          <p className="text-muted mb-0">
            {allPositions.length} Active Positions
          </p>
        </div>

        <button className="btn btn-outline-primary">Position Analytics</button>
      </div>

      {/* Summary Cards */}
      <div className="row mb-4">
        <div className="col-md-3">
          <div className="card shadow-sm border-0">
            <div className="card-body">
              <small className="text-muted">Investment</small>
              <h4>₹{totalInvestment.toFixed(2)}</h4>
            </div>
          </div>
        </div>

        <div className="col-md-3">
          <div className="card shadow-sm border-0">
            <div className="card-body">
              <small className="text-muted">Current Value</small>
              <h4>₹{currentValue.toFixed(2)}</h4>
            </div>
          </div>
        </div>

        <div className="col-md-3">
          <div className="card shadow-sm border-0">
            <div className="card-body">
              <small className="text-muted">Net P&L</small>
              <h4 className={totalProfit >= 0 ? "text-success" : "text-danger"}>
                ₹{totalProfit.toFixed(2)}
              </h4>
            </div>
          </div>
        </div>

        <div className="col-md-3">
          <div className="card shadow-sm border-0">
            <div className="card-body">
              <small className="text-muted">Return</small>
              <h4 className={totalProfit >= 0 ? "text-success" : "text-danger"}>
                {totalReturn}%
              </h4>
            </div>
          </div>
        </div>
      </div>

      {/* Positions Table */}
      <div className="card shadow-sm border-0">
        <div className="card-header bg-white">
          <h5 className="mb-0">Open Positions</h5>
        </div>

        <div className="card-body">
          <div className="order-table table-responsive">
            <table className="table table-hover align-middle">
              <thead className="table-light">
                <tr>
                  <th>Product</th>
                  <th>Instrument</th>
                  <th>Qty.</th>
                  <th>Avg.</th>
                  <th>LTP</th>
                  <th>P&L</th>
                  <th>Change</th>
                </tr>
              </thead>

              <tbody>
                {allPositions.map((stock, index) => {
                  const curvalue = stock.price * stock.qty;

                  const isProfit = curvalue - stock.avg * stock.qty >= 0;

                  const profClass = isProfit ? "text-success" : "text-danger";

                  const dayClass = stock.isLoss
                    ? "text-danger"
                    : "text-success";

                  return (
                    <tr key={index}>
                      <td>{stock.product}</td>
                      <td>{stock.name}</td>
                      <td>{stock.qty}</td>
                      <td>₹{stock.avg.toFixed(2)}</td>
                      <td>₹{stock.price.toFixed(2)}</td>

                      <td className={profClass}>
                        ₹{(curvalue - stock.avg * stock.qty).toFixed(2)}
                      </td>

                      <td className={dayClass}>{stock.day}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </>
  );
};

export default Positions;
