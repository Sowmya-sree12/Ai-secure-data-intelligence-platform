import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
function LandingPage() {
  const navigate = useNavigate();
  const [showGuide, setShowGuide] = useState(false);

  return (
    <div className="landing-pro">
      <div className="left">
        <span className="tag">AI-POWERED SECURITY</span>

        <h1>
          Secure Your Data <br />
          <span>Before It Leaks</span>
        </h1>

        <p className="desc">
          Real-time detection of sensitive data, exposed credentials,
          and security anomalies — before they become incidents.
        </p>

        <div className="feature-boxes">
          <div>🔍 Detect sensitive data</div>
          <div>📊 Analyze log anomalies</div>
          <div>🧠 AI risk scoring</div>
          <div>🛡 Prevent data leaks</div>
        </div>

        <div className="buttons">
          <button
            className="primary-btn"
            onClick={() => navigate("/analyze")}
          >
            Start Secure Analysis
          </button>
          <button className="secondary-btn" onClick={() => navigate("/how-it-works")}>Learn More</button>
        </div>
      </div>
      <div className="right">
        <div className="card high-score">
          <h2>98.6</h2>
          <p>Security Score</p>
          <span>Protected • Real-time</span>
        </div>
      </div>

      <div className="stats">
        <div><h3>12B+</h3><p>Scans completed</p></div>
        <div><h3>99.9%</h3><p>Uptime SLA</p></div>
        <div><h3>4,200+</h3><p>Teams protected</p></div>
        <div><h3>&lt;50ms</h3><p>Detection latency</p></div>
      </div>

      {showGuide && (
        <div className="guide-overlay">
          <div className="guide-box">
            <button
              className="close-btn"
              onClick={() => setShowGuide(false)}
            >
              ✕
            </button>

            <h2>🚀 How It Works</h2>

            <div className="guide-steps">
              <div className="step">
                <span>1</span>
                <p>Paste logs or upload a .txt/.log file</p>
              </div>

              <div className="step">
                <span>2</span>
                <p>Click <b>Analyze</b> to scan your data</p>
              </div>

              <div className="step">
                <span>3</span>
                <p>AI detects sensitive data & anomalies</p>
              </div>

              <div className="step">
                <span>4</span>
                <p>View risk score, insights & masked output</p>
              </div>

              <div className="step">
                <span>5</span>
                <p>Take action to prevent data leaks 🚨</p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default LandingPage;