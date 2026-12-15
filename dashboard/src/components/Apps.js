import React from "react";
import { Link } from "react-router-dom";
const Apps = () => {
  return (
    <>
      <div className="mb-4">
        <h2 className="fw-bold">TradeFlow AI Hub</h2>
        <p className="text-muted">
          AI-powered tools to analyze and improve your investment decisions.
        </p>
      </div>

      <div className="row g-4">
        <div className="col-md-4">
          <div className="card shadow-sm border-0 h-100">
            <div className="card-body">
              <h4>📊 Portfolio Advisor</h4>
              <p className="text-muted">
                Analyze your portfolio and receive AI-generated investment
                suggestions.
              </p>

              <Link to="/portfolio" className="btn btn-primary">
                Launch
              </Link>
            </div>
          </div>
        </div>

        <div className="col-md-4">
          <div className="card shadow-sm border-0 h-100">
            <div className="card-body">
              <h4>🤖 Financial Chatbot</h4>
              <p className="text-muted">
                Ask finance and stock market questions powered by AI.
              </p>

              <Link to="/chatbot" className="btn btn-success">Launch</Link>
            </div>
          </div>
        </div>
        
      </div>
      <div className="card mt-5 shadow-sm border-0">
        <div className="card-body">
          <h4>🚀 Upcoming Features</h4>

          <ul className="mb-0">
            <li>Portfolio Health Score</li>
            <li>Risk Analysis</li>
            <li>Sector Allocation</li>
            <li>Portfolio Report (PDF)</li>
            <li>Goal-based Investing</li>
          </ul>
        </div>
      </div>
    </>
  );
};

export default Apps;
