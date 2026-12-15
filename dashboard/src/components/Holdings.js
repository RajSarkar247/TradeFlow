import React, { useState, useEffect } from "react";
//import { holdings } from "../data/data";
import axios from "axios";
import { VerticalGraph } from "./VerticalGraph";
import { watchlist } from "../data/data";
const Holdings = () => {
  const [allHoldings, setAllHoldings] = useState([]);
  const token = localStorage.getItem("token");
  //connects frontend to backend api and fetches data from database
  useEffect(() => {
    axios
      .get("http://localhost:3002/allHoldings", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      })
      .then((res) => {
        console.log(res.data);
        setAllHoldings(res.data);
      });
  }, []);

  const labels = allHoldings.map((subArray) => subArray.name);
  const data = {
    labels: labels,
    datasets: [
      {
        label: "Portfolio Value",
        data: allHoldings.map((stock) => stock.price * stock.qty),
        backgroundColor: "rgba(255, 99, 132, 0.5)",
      },
    ],
  };

  const totalInvestment = allHoldings.reduce(
    (sum, stock) => sum + stock.avg * stock.qty,
    0,
  );

  const currentValue = allHoldings.reduce(
    (sum, stock) => sum + stock.price * stock.qty,
    0,
  );

  const totalProfit = currentValue - totalInvestment;
  const topGainer =
    allHoldings.length > 0
      ? allHoldings.reduce((a, b) =>
          a.price - a.avg > b.price - b.avg ? a : b,
        )
      : null;
  const topLoser =
    allHoldings.length > 0
      ? allHoldings.reduce((a, b) =>
          a.price - a.avg < b.price - b.avg ? a : b,
        )
      : null;
  const totalReturn =
    totalInvestment > 0
      ? ((totalProfit / totalInvestment) * 100).toFixed(2)
      : 0;
  const largestHolding =
    allHoldings.length > 0
      ? allHoldings.reduce((a, b) =>
          a.price * a.qty > b.price * b.qty ? a : b,
        )
      : null;
  const bestStock =
    allHoldings.length > 0
      ? allHoldings.reduce((a, b) =>
          (a.price - a.avg) / a.avg > (b.price - b.avg) / b.avg ? a : b,
        )
      : null;

  return (
    <>
      <div className="d-flex justify-content-between align-items-center mb-4">
        <div>
          <h3 className="fw-bold">Holdings</h3>
          <p className="text-muted mb-0">
            {allHoldings.length} Stocks in Portfolio
          </p>
        </div>

        <button className="btn btn-outline-primary">Portfolio Analytics</button>
      </div>
      {/*<h3 className="title">Holdings ({allHoldings.length})</h3>*/}

      {/* Summary Cards */}
      <div className="row mb-4">
        <div className="col-md-4">
          <div className="card shadow-sm border-0">
            <div className="card-body">
              <small className="text-muted">Total Investment</small>
              <h4>₹{totalInvestment.toFixed(2)}</h4>
            </div>
          </div>
        </div>

        <div className="col-md-4">
          <div className="card shadow-sm border-0">
            <div className="card-body">
              <small className="text-muted">Current Value</small>
              <h4>₹{currentValue.toFixed(2)}</h4>
            </div>
          </div>
        </div>

        <div className="col-md-4">
          <div className="card shadow-sm border-0">
            <div className="card-body">
              <small className="text-muted">Overall P&L</small>
              <h4 className={totalProfit >= 0 ? "text-success" : "text-danger"}>
                ₹{totalProfit.toFixed(2)}
                <small> ({totalReturn}%)</small>
              </h4>
            </div>
          </div>
        </div>
      </div>

      <div className="row mb-4">
        <div className="col-md-3">
          <div className="card shadow-sm border-0">
            <div className="card-body">
              <small className="text-muted">🏆 Top Gainer</small>
              <h5>{topGainer?.name}</h5>
              <p className="text-success">
                ₹{topGainer ? (topGainer.price - topGainer.avg).toFixed(2) : 0}
              </p>
            </div>
          </div>
        </div>

        <div className="col-md-3">
          <div className="card shadow-sm border-0">
            <div className="card-body">
              <small className="text-muted">📉 Top Loser</small>
              <h5>{topLoser?.name}</h5>
              <p className="text-danger">
                ₹{topLoser ? (topLoser.price - topLoser.avg).toFixed(2) : 0}
              </p>
            </div>
          </div>
        </div>

        <div className="col-md-3">
          <div className="card shadow-sm border-0">
            <div className="card-body">
              <small className="text-muted">💼 Largest Holding</small>
              <h5>{largestHolding?.name}</h5>
              <p>
                ₹
                {largestHolding
                  ? (largestHolding.price * largestHolding.qty).toFixed(2)
                  : 0}
              </p>
            </div>
          </div>
        </div>

        <div className="col-md-3">
          <div className="card shadow-sm border-0">
            <div className="card-body">
              <small className="text-muted">⭐ Best Performer</small>
              <h5>{bestStock?.name}</h5>
              <p className="text-success">
                {bestStock
                  ? (
                      ((bestStock.price - bestStock.avg) / bestStock.avg) *
                      100
                    ).toFixed(2)
                  : 0}
                %
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Holdings Table */}
      <div className="card shadow-sm border-0 mb-4">
        <div className="card-header bg-white">
          <h5 className="mb-0">Current Holdings</h5>
        </div>

        <div className="card-body">
          <div className="order-table table-responsive">
            <table className="table table-hover align-middle">
              <thead className="table-light">
                <tr>
                  <th>Instrument</th>
                  <th>Qty.</th>
                  <th>Avg. Cost</th>
                  <th>LTP</th>
                  <th>Current Value</th>
                  <th>P&L</th>
                  <th>Net Chg.</th>
                  <th>Day Chg.</th>
                </tr>
              </thead>

              <tbody>
                {allHoldings.map((stock, index) => {
                  const curvalue = stock.price * stock.qty;
                  const isProfit = curvalue - stock.avg * stock.qty >= 0.0;

                  const profClass = isProfit ? "profit" : "loss";
                  const dayClass = stock.isLoss ? "loss" : "profit";

                  return (
                    <tr key={index}>
                      <td>{stock.name}</td>
                      <td>{stock.qty}</td>
                      <td>{stock.avg.toFixed(2)}</td>
                      <td>{stock.price.toFixed(2)}</td>
                      <td>{curvalue.toFixed(2)}</td>

                      <td className={profClass}>
                        {(curvalue - stock.avg * stock.qty).toFixed(2)}
                      </td>

                      <td className={profClass}>{stock.net}</td>

                      <td className={dayClass}>{stock.day}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Chart */}
      <div className="card shadow-sm border-0">
        <div className="card-header bg-white">
          <h5 className="mb-0">Holdings Distribution</h5>
        </div>

        <div className="card-body">
          <VerticalGraph data={data} />
        </div>
      </div>
    </>
  );
};
export default Holdings;
