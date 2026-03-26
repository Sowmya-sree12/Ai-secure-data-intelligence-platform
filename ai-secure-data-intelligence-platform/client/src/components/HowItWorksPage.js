import React from "react";
import { useNavigate } from "react-router-dom";

function HowItWorksPage() {
  const navigate = useNavigate();

  return (
    <div className="how-page">
      <button className="back-btn" onClick={() => navigate("/")}>
        ← Back
      </button>
      <h1 className="how-title">🚀 How It Works</h1>
      <p className="how-sub">
        A simple 5-step process to detect, analyze and prevent data leaks using AI.
      </p>
      <div className="steps-container">
        <div className="step-card">
          <div className="icon">📂</div>
          <h3>Upload or Paste Data</h3>
          <p>
            Paste logs directly or upload .txt/.log files containing system activity.
          </p>
        </div>

        <div className="step-card">
          <div className="icon">⚡</div>
          <h3>Run Secure Analysis</h3>
          <p>
            Click Analyze to start scanning your data for sensitive information instantly.
          </p>
        </div>

        <div className="step-card">
          <div className="icon">🧠</div>
          <h3>AI Detection Engine</h3>
          <p>
            AI identifies exposed credentials, anomalies, and hidden threats in real-time.
          </p>
        </div>

        <div className="step-card">
          <div className="icon">📊</div>
          <h3>Risk Scoring & Insights</h3>
          <p>
            Get a clear risk score with actionable insights to understand security issues.
          </p>
        </div>

        <div className="step-card">
          <div className="icon">🛡</div>
          <h3>Secure Output</h3>
          <p>
            Sensitive data is masked and recommendations are provided to prevent leaks.
          </p>
        </div>
      </div>
    </div>
  );
}

export default HowItWorksPage;