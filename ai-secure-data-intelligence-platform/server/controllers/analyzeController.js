const { GoogleGenerativeAI } = require("@google/generative-ai");
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

const messageMap = {
  email: "Email found in logs",
  password: "Password exposed in plain text",
  api_key: "API key exposed in logs",
  stack_trace: "Error or stack trace reveals system details",
  failed_login: "Multiple failed login attempts detected",
};

async function getAIInsights(content) {
  try {
    const model = genAI.getGenerativeModel({ model: "gemini-2.0-flash" });

    const prompt = `
You are a cybersecurity AI system.

Analyze the following log data and return ONLY valid JSON.

Do NOT add any explanation text.

JSON format:
{
  "summary": "A clear security-focused summary explaining risks",
  "insights": [
    "Insight 1",
    "Insight 2",
    "Insight 3"
  ]
}

Focus on:
- Sensitive data exposure
- Security risks
- Suspicious activity
- System errors

Log Data:
${content}
`;

    const result = await model.generateContent(prompt);
    const text = result.response.text();
    const cleanText = text.replace(/```json|```/g, "");
    const match = cleanText.match(/\{[\s\S]*\}/);
    if (match) {
      return JSON.parse(match[0]);
    }
    return {
      summary: text,
      insights: [],
    };
  } catch (err) {
    console.error("Gemini Error:", err.message);

    if (err.status === 429 || err.message.toLowerCase().includes("quota") || err.message.includes("429")) {
      console.warn("⚠️ Gemini API quota exceeded. Returning cached/fallback insights.");
      return {
        summary: "Sensitive data and potential security risks detected, but detailed AI summary is unavailable due to Gemini quota limits.",
        insights: [
          "Review findings for exposed credentials",
          "Apply immediate masking controls",
          "Monitor and increase Gemini API quota"
        ],
      };
    }

    return {
      summary: "AI analysis failed. Using standard findings instead.",
      insights: [],
    };
  }
}
function logAnalyzer(lines) {
  const findings = [];

  lines.forEach((line, index) => {
    const lower = line.toLowerCase();

    if (lower.includes("login failed")) {
      findings.push({
        type: "failed_login",
        value: line,
        risk: "medium",
        line: index + 1,
        message: messageMap["failed_login"],
      });
    }

    if (lower.includes("exception") || lower.includes("error")) {
      findings.push({
        type: "stack_trace",
        value: line,
        risk: "medium",
        line: index + 1,
        message: messageMap["stack_trace"],
      });
    }
  });

  return findings;
}

exports.analyzeContent = async (req, res) => {
  try {
    let inputText = "";

    // INPUT
    if (req.file) {
      inputText = req.file.buffer.toString();
    } else {
      inputText = req.body.content;
    }

    if (!inputText || inputText.trim() === "") {
      return res.status(400).json({ error: "No input provided" });
    }

    const lines = inputText.split("\n");
    let findings = [];
    lines.forEach((line, index) => {
      const lower = line.toLowerCase();
      const emailMatch = line.match(
        /[a-zA-Z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,}/
      );

      if (emailMatch) {
        findings.push({
          type: "email",
          value: emailMatch[0],
          risk: "low",
          line: index + 1,
          message: messageMap["email"],
        });
      }

      if (lower.includes("password")) {
        const valueMatch = line.split("=")[1] || "hidden";

        findings.push({
          type: "password",
          value: valueMatch.trim(),
          risk: "critical",
          line: index + 1,
          message: messageMap["password"],
        });
      }

      if (lower.includes("api_key") || lower.includes("api-key")) {
        const valueMatch = line.split("=")[1] || "hidden";

        findings.push({
          type: "api_key",
          value: valueMatch.trim(),
          risk: "high",
          line: index + 1,
          message: messageMap["api_key"],
        });
      }
    });

    const logFindings = logAnalyzer(lines);
    findings = [...findings, ...logFindings];
    let risk_score = 0;

    findings.forEach((f) => {
      if (f.risk === "critical") risk_score += 5;
      else if (f.risk === "high") risk_score += 3;
      else if (f.risk === "medium") risk_score += 2;
      else risk_score += 1;
    });

    let risk_level = "low";
    if (risk_score >= 10) risk_level = "high";
    else if (risk_score >= 5) risk_level = "medium";

    const aiData = await getAIInsights(inputText);
    const summary = aiData.summary;
    const insights = aiData.insights;
    res.json({
      summary,
      content_type: "log",
      findings,
      risk_score,
      risk_level,
      action: "masked",
      insights,
      logs: inputText,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Analysis failed" });
  }
};