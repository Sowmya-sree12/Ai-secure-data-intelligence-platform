import React from "react";

function ObservabilityPanel({ observability }) {
  if (!observability) return null;

  return (
    <div className="observability-box">
      <h3>Observability</h3>
      <div className="observability-grid">
        <div><strong>Processing Time:</strong> {observability.processing_time_ms} ms</div>
        <div><strong>Lines Scanned:</strong> {observability.lines_scanned}</div>
        <div><strong>Findings Count:</strong> {observability.findings_count}</div>
        <div><strong>Input Type:</strong> {observability.input_type}</div>
        <div><strong>Timestamp:</strong> {observability.timestamp}</div>
      </div>
    </div>
  );
}

export default ObservabilityPanel;