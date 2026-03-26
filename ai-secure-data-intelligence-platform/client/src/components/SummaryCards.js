import React from "react";

function SummaryCards({ result }) {
  return (
    <div className="summary-grid">
      <div>
        <h4>Risk Score</h4>
        <p>{result.risk_score}</p>
      </div>
      <div>
        <h4>Risk Level</h4>
        <p>
          <span className={`badge ${result.risk_level}`}>{result.risk_level}</span>
        </p>
      </div>
      <div>
        <h4>Findings Count</h4>
        <p>{result.findings.length}</p>
      </div>
      <div>
        <h4>Action</h4>
        <p>{result.action}</p>
      </div>
    </div>
  );
}

export default SummaryCards;