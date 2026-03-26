import React, { useState } from "react";
import axios from "axios";
import SummaryCards from "./SummaryCards";
import InsightsPanel from "./InsightsPanel";
import FindingsTable from "./FindingsTable";
import LogViewer from "./LogViewer";
import ObservabilityPanel from "./ObservabilityPanel";

function InputForm() {
  const [inputType, setInputType] = useState("log");
  const [content, setContent] = useState(`2026-03-10 10:00:01 INFO User login
email=admin@company.com
password=admin123
api_key=sk-prod-xyz
ERROR stack trace: NullPointerException at service.java:45
login failed for IP 192.168.1.10`);
  const [file, setFile] = useState(null);
  const [mask, setMask] = useState(true);
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [showModal, setShowModal] = useState(false);

  const handleAnalyze = async (e) => {
    e.preventDefault();
    if (file && content.trim()) {
      alert("Please provide input either by file OR text, not both.");
      return;
  }
    setLoading(true);

    try {
      const formData = new FormData();

      formData.append("input_type", inputType);
      formData.append("mask", mask);
      if (file) {
  formData.append("file", file);
} else {
  formData.append("content", content);
}
      

      const res = await axios.post(
        "https://ai-secure-data-intelligence-platform-ngis.onrender.com/api/analyze",
        formData,
        {
          headers: { "Content-Type": "multipart/form-data" },
        }
      );

      setResult(res.data);
      setShowModal(true);
    } catch (error) {
      console.error(error);
      alert(error?.response?.data?.error || "Analysis failed");
    } finally {
      setLoading(false);
    }
  };

  const closeModal = () => setShowModal(false);

  return (
    <>
      <div className={showModal ? "blur-background" : ""}>
        <form className="form-card" onSubmit={handleAnalyze}>
          <div className={`drop-zone ${file ? "drag-active" : ""}`}
          onDragOver={(e) => e.preventDefault()}
          onDrop={(e) => { e.preventDefault();
            const droppedFile = e.dataTransfer.files[0];
            if (droppedFile) {
              if (!droppedFile.name.endsWith(".txt") && !droppedFile.name.endsWith(".log")) 
                {
                  alert("Only .txt or .log files allowed");
                  return;
                }
                setFile(droppedFile);
                setContent("");
              }
            }}
          >
            <p>📂 Drag & Drop your .txt or .log file here</p>
            <p>or paste content below</p>
            {file && <p>✅ Selected: {file.name}</p>}
          </div>

          <label>Input Type</label>
          <select
            value={inputType}
            onChange={(e) => setInputType(e.target.value)}
          >
            <option value="text">Text</option>
            <option value="file">File</option>
            <option value="sql">SQL</option>
            <option value="chat">Chat</option>
            <option value="log">Log</option>
          </select>

          <label>Paste Content</label>
          <textarea 
          rows="12"
          value={content}
          onChange={(e) => setContent(e.target.value)}
          disabled={file ? true : false}  
          />
          <div className="checkbox-row">
            <label>
              <input
                type="checkbox"
                checked={mask}
                onChange={(e) => setMask(e.target.checked)}
              />
              Mask sensitive data
            </label>
          </div>
          <button type="submit" disabled={loading}>
            {loading ? (
              <>
                <span className="spinner"></span> Analyzing...
              </>
            ) : (
              "Analyze"
            )}
          </button>
        </form>
      </div>
      {showModal && result && (
        <div className="modal-overlay" onClick={closeModal}>
          <div
            className="modal-content slide-up"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="modal-header">
              <h2>Analysis Result</h2>
              <button className="close-btn" onClick={closeModal}>
                ×
              </button>
            </div>

            <p>
              <strong>Summary:</strong> {result?.summary}
            </p>
            <InsightsPanel result={result} />
            <p>
              <strong>Policy Reason:</strong> {result.policy_reason}
            </p>
            <SummaryCards result={result} />
            <FindingsTable findings={result.findings} />
            <ObservabilityPanel observability={result.observability} />
            <LogViewer
              logs={result.logs}
              findings={result.findings}
            />

            <div className="modal-footer">
              <button className="close-modal-btn" onClick={closeModal}>
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

export default InputForm;