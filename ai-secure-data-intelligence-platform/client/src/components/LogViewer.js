import React from "react";

function LogViewer({ logs, findings }) {
  if (!logs) return null;

  const lines = logs.split("\n").filter(line => line.trim() !== ""); 

  return (
    <div className="log-viewer">
      <h3>Log Viewer</h3>
      <div className="risk-legend">
  <span className="legend-item">
    <span className="legend-dot low"></span> Low
  </span>

  <span className="legend-item">
    <span className="legend-dot medium"></span> Medium
  </span>

  <span className="legend-item">
    <span className="legend-dot high"></span> High
  </span>

  <span className="legend-item">
    <span className="legend-dot critical"></span> Critical
  </span>
</div>

      <div className="log-container">
        {lines.map((line, index) => {
          const lineNumber = index + 1;

          const match = findings?.find(f => f.line === lineNumber);

          return (
            <div key={index} className={`log-line ${match ? `risk-${match.risk}` : ""}`} >
              <span className="line-number">{lineNumber}</span>
              <span className="line-text">{line}</span>
              {match && (
                <span className={`tag tag-${match.risk}`}>
                  {match.type}
                </span>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default LogViewer;