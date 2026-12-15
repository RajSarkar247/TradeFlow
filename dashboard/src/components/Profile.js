import React, { useState, useEffect } from "react";
import axios from "axios";
import DoughnutChart from "./DoughnutChart";
import "./Profile.css";

const Profile = () => {
  const token = localStorage.getItem("token");
  const user = JSON.parse(localStorage.getItem("user"));

  const [allHoldings, setAllHoldings] = useState([]);
  const [allOrders, setAllOrders] = useState([]);

  useEffect(() => {
    axios
      .get("http://localhost:3002/allHoldings", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      })
      .then((res) => setAllHoldings(res.data));

    axios
      .get("http://localhost:3002/allOrders", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      })
      .then((res) => setAllOrders(res.data));
  }, []);

  const investment = allHoldings.reduce(
    (sum, stock) => sum + stock.avg * stock.qty,
    0,
  );

  const currentValue = allHoldings.reduce(
    (sum, stock) => sum + stock.price * stock.qty,
    0,
  );

  const profit = currentValue - investment;
  const healthScore = () => {
    let score = 100;

    if (allHoldings.length < 5) score -= 20;

    if (profit < 0) score -= 30;

    const maxInvestment = Math.max(...allHoldings.map((s) => s.avg * s.qty), 0);

    if (investment > 0 && maxInvestment / investment > 0.5) score -= 20;

    return Math.max(score, 0);
  };

  const score = healthScore();

  const chartData = {
    labels: allHoldings.map((s) => s.name),
    datasets: [
      {
        data: allHoldings.map((s) => s.price * s.qty),
        backgroundColor: [
          "#36A2EB",
          "#FF6384",
          "#FFCE56",
          "#4BC0C0",
          "#9966FF",
          "#FF9F40",
          "#00C49F",
        ],
      },
    ],
  };

  const bestStock =
    allHoldings.length > 0
      ? allHoldings.reduce((a, b) =>
          a.price - a.avg > b.price - b.avg ? a : b,
        )
      : null;

  const worstStock =
    allHoldings.length > 0
      ? allHoldings.reduce((a, b) =>
          a.price - a.avg < b.price - b.avg ? a : b,
        )
      : null;

  return (
    <>
      <div className="profile-container">
        <div className="profile-card">
          <div style={{ textAlign: "center" }}>
            <div
              className="rounded-circle bg-primary text-white d-inline-flex justify-content-center align-items-center"
              style={{
                width: "90px",
                height: "90px",
                margin: "auto",
                fontSize: "35px",
                fontWeight: "bold",
              }}
            >
              {user?.name?.charAt(0).toUpperCase()}
            </div>

            <h3 style={{ marginTop: "15px" }}>{user?.name}</h3>
            <p style={{ color: "gray" }}>{user?.email}</p>
          </div>

          <hr />

          <div className="profile-stats">
            <div className="profile-stat">
              <h4>₹{currentValue.toFixed(2)}</h4>
              <p>Portfolio Value</p>
            </div>

            <div className="profile-stat">
              <h4>₹{investment.toFixed(2)}</h4>
              <p>Investment</p>
            </div>

            <div className="profile-stat">
              <h4 className={profit >= 0 ? "profit" : "loss"}>
                ₹{profit.toFixed(2)}
              </h4>
              <p>Total P&L</p>
            </div>

            <div className="profile-stat">
              <h4>{allOrders.length}</h4>
              <p>Total Orders</p>
            </div>
          </div>
        </div>

        <div className="profile-row">
          <div className="profile-col">
            <div className="profile-card">
              <h4>Account Information</h4>

              <hr />

              <p>
                <b>Name :</b> {user?.name}
              </p>
              <p>
                <b>Email :</b> {user?.email}
              </p>
              <p>
                <b>Total Holdings :</b> {allHoldings.length}
              </p>
              <p>
                <b>Total Orders :</b> {allOrders.length}
              </p>
            </div>
          </div>

          <div className="profile-col">
            <div className="profile-card">
              <h4>Portfolio Health</h4>

              <div className="health-bar">
                <div className="health-fill" style={{ width: `${score}%` }}>
                  {score}/100
                </div>
              </div>

              <hr />

              <h4>AI Features</h4>

              <button className="btn btn-primary w-100 mb-2">
                Portfolio Advisor
              </button>

              <button className="btn btn-success w-100 mb-2">
                Financial Chatbot
              </button>

              <button className="btn btn-warning w-100">Trade Journal</button>
            </div>
          </div>
        </div>

        <div className="profile-card" style={{ marginTop: "25px" }}>
          <h4>Portfolio Allocation</h4>

          <div style={{ width: "350px", margin: "30px auto" }}>
            <DoughnutChart data={chartData} />
          </div>
        </div>

        <div className="logout-section">
          <button
            className="btn btn-danger"
            onClick={() => {
              localStorage.clear();
              window.location.href = "http://localhost:3001";
            }}
          >
            Logout
          </button>
        </div>
      </div>
    </>
  );
};

export default Profile;
