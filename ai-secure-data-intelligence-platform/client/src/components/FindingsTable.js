import React from "react";

function FindingsTable({ findings }) {
  return (
    <div className="findings-box">
      <h3>Findings</h3>
      {findings.length === 0 ? (
        <p>No findings detected.</p>
      ) : (
        <table>
          <thead>
            <tr>
              <th>Type</th>
              <th>Value</th>
              <th>Risk</th>
              <th>Line</th>
              <th>Message</th>
            </tr>
          </thead>
          <tbody>
            {findings.map((item, index) => (
              <tr key={index}>
                <td>{item.type}</td>
                <td>{item.value || "-"}</td>
                <td>{item.risk}</td>
                <td>{item.line}</td>
                <td>{item.message}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

export default FindingsTable;