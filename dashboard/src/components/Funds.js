import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
const Funds = () => {
  const [funds, setFunds] = useState(null);
  const fetchFunds = async () => {
    try {
      const token = localStorage.getItem("token");

      const res = await axios.get("http://localhost:3002/funds", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      setFunds(res.data);
    } catch (err) {
      console.log(err);
    }
  };
  const addFunds = async () => {
    const amount = prompt("Enter amount to deposit:");

    if (!amount || Number(amount) <= 0) return;

    try {
      const token = localStorage.getItem("token");

      await axios.post(
        "http://localhost:3002/deposit",
        {
          amount: Number(amount),
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        },
      );

      await fetchFunds();

      alert("Funds added successfully!");
    } catch (err) {
      console.log(err);
      alert("Failed to add funds.");
    }
  };

  const withdrawFunds = async () => {
    const amount = prompt("Enter amount to withdraw:");

    if (!amount || Number(amount) <= 0) return;

    try {
      const token = localStorage.getItem("token");

      await axios.post(
        "http://localhost:3002/withdraw",
        {
          amount: Number(amount),
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        },
      );

      await fetchFunds();

      alert("Withdrawal successful!");
    } catch (err) {
      console.log(err);

      if (err.response?.data?.message) {
        alert(err.response.data.message);
      } else {
        alert("Withdrawal failed.");
      }
    }
  };

  useEffect(() => {
    fetchFunds();
  }, []);

  if (!funds) {
    return (
      <div className="text-center mt-5">
        <div className="spinner-border"></div>
        <p className="mt-3">Loading Funds...</p>
      </div>
    );
  }

  return (
    <>
      {/* Header */}
      <div className="d-flex justify-content-between align-items-center mb-4">
        <div>
          <h2 className="fw-bold">Funds</h2>
          <p className="text-muted mb-0">
            Manage your trading balance and margins
          </p>
        </div>

        <div>
          <button className="btn btn-success me-2" onClick={addFunds}>
            + Add Funds
          </button>
          <button className="btn btn-outline-danger" onClick={withdrawFunds}>
            Withdraw
          </button>
        </div>
      </div>

      {/* Top Cards */}
      <div className="row g-3 mb-4">
        <div className="col-md-3">
          <div className="card shadow-sm border-0">
            <div className="card-body">
              <small className="text-muted">Available Balance</small>
              <h3 className="text-success">
                ₹{funds.availableBalance.toFixed(2)}
              </h3>
            </div>
          </div>
        </div>

        <div className="col-md-3">
          <div className="card shadow-sm border-0">
            <div className="card-body">
              <small className="text-muted">Used Margin</small>
              <h3>₹{funds.usedMargin.toFixed(2)}</h3>
            </div>
          </div>
        </div>

        <div className="col-md-3">
          <div className="card shadow-sm border-0">
            <div className="card-body">
              <small className="text-muted">Available Cash</small>
              <h3>₹{funds.availableBalance.toFixed(2)}</h3>
            </div>
          </div>
        </div>

        <div className="col-md-3">
          <div className="card shadow-sm border-0">
            <div className="card-body">
              <small className="text-muted">Opening Balance</small>
              <h3>₹{funds.openingBalance.toFixed(2)}</h3>
            </div>
          </div>
        </div>
      </div>

      <div className="row">
        {/* Fund Details */}
        <div className="col-lg-8">
          <div className="card shadow-sm border-0">
            <div className="card-header bg-white">
              <h5 className="mb-0">Fund Details</h5>
            </div>

            <div className="card-body">
              <table className="table table-borderless">
                <tbody>
                  <tr>
                    <td>Payin</td>
                    <td className="text-end">₹{funds.payin.toFixed(2)}</td>
                  </tr>

                  <tr>
                    <td>SPAN Margin</td>
                    <td className="text-end">₹0.00</td>
                  </tr>

                  <tr>
                    <td>Delivery Margin</td>
                    <td className="text-end">₹0.00</td>
                  </tr>

                  <tr>
                    <td>Exposure</td>
                    <td className="text-end">₹0.00</td>
                  </tr>

                  <tr>
                    <td>Options Premium</td>
                    <td className="text-end">₹0.00</td>
                  </tr>

                  <tr>
                    <td>Collateral (Liquid Funds)</td>
                    <td className="text-end">₹0.00</td>
                  </tr>

                  <tr>
                    <td>Collateral (Equity)</td>
                    <td className="text-end">₹0.00</td>
                  </tr>

                  <tr className="fw-bold">
                    <td>Total Collateral</td>
                    <td className="text-end">₹0.00</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Commodity */}
        <div className="col-lg-4">
          <div className="card shadow-sm border-0 text-center">
            <div className="card-body">
              <h5>Commodity Account</h5>

              <p className="text-muted">You don't have a commodity account.</p>

              <Link className="btn btn-primary">Open Account</Link>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Funds;
