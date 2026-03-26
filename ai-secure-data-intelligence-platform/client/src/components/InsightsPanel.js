import React from "react";

function InsightsPanel({ result }) {
  if (!result) return null;

  return (
    <div className="insights-box">
      <h3>AI Insights</h3>

      <ul>
        {result.insights?.map((insight, index) => (
          <li key={index}>{insight}</li>
        ))}
      </ul>
    </div>
  );
}

export default InsightsPanel;