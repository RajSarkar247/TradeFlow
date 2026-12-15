import React, { useState } from "react";
import axios from "axios";

const Portfolio = () => {
  const [analysis, setAnalysis] = useState("");
  const [loading, setLoading] = useState(false);

  const analyzePortfolio = async () => {
    setLoading(true);

    try {
      const token = localStorage.getItem("token");

      const res = await axios.post(
        "http://localhost:3002/ai/portfolioAdvisor",
        {},
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        },
      );

      setAnalysis(res.data.advice);
    } catch (err) {
      console.log(err);
      setAnalysis("Failed to analyze portfolio.");
    }

    setLoading(false);
  };

  return (
    <>
      <div>
        <button
          className="btn btn-primary"
          onClick={analyzePortfolio}
          disabled={loading}
        >
          {" "}
          {loading ? "Analyzing..." : "Analyze Portfolio"}
        </button>
      </div>
      <div className="card shadow-sm border-0">
        <div className="card-body">
          {!analysis && !loading && (
            <div className="text-center py-5">
              <h4>No Analysis Yet</h4>
              <p className="text-muted">
                {" "}
                Click "Analyze Portfolio" to generate your AI report.{" "}
              </p>{" "}
            </div>
          )}
          {loading && (
            <div className="text-center py-5">
              {" "}
              <div className="spinner-border text-primary"></div>{" "}
              <p className="mt-3">Analyzing your portfolio...</p>{" "}
            </div>
          )}{" "}
          {analysis && (
            <>
              {" "}
              <h4 className="mb-4">AI Analysis</h4>{" "}
              <div
                style={{
                  whiteSpace: "pre-wrap",
                  lineHeight: "1.8",
                  fontSize: "15px",
                }}
              >
                {" "}
                {analysis}{" "}
              </div>{" "}
            </>
          )}
        </div>
      </div>
    </>
  );
};

export default Portfolio;
