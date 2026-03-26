function generateInsights(findings, logMeta = {}) {
  const insights = [];

  if (findings.some((f) => f.type === "api_key")) {
    insights.push("API key exposed in logs or input content");
  }

  if (findings.some((f) => f.type === "password")) {
    insights.push("Sensitive credentials exposed in plain text");
  }

  if (findings.some((f) => f.type === "stack_trace")) {
    insights.push("Stack trace reveals internal system details");
  }

  if (findings.some((f) => f.type === "hardcoded_secret")) {
    insights.push("Hardcoded secret detected, which is a critical security risk");
  }

  if (logMeta.failedLoginCount >= 3) {
    insights.push("Multiple failed login attempts suggest possible brute-force behavior");
  } else if (logMeta.failedLoginCount > 0) {
    insights.push("Authentication failures detected in logs");
  }

  if (logMeta.suspiciousIPs && logMeta.suspiciousIPs.length > 0) {
    insights.push("Repeated suspicious IP activity observed");
  }

  if (findings.some((f) => f.type === "suspicious_pattern")) {
    insights.push("Debug or verbose information may leak sensitive internals");
  }

  if (findings.some((f) => f.type === "email")) {
    insights.push("Personally identifiable information appears in the content");
  }

  if (insights.length === 0) {
    insights.push("No major security issues detected, but continued monitoring is recommended");
  }

  return [...new Set(insights)];
}

function generateSummary(findings, riskLevel) {
  if (findings.length === 0) {
    return "Content analyzed successfully. No sensitive data or major security issues detected.";
  }

  const hasCreds = findings.some((f) =>
    ["api_key", "password", "token", "hardcoded_secret"].includes(f.type)
  );
  const hasErrors = findings.some((f) => f.type === "stack_trace");
  const hasPII = findings.some((f) => ["email", "phone"].includes(f.type));

  if (hasCreds && hasErrors) {
    return `Content contains sensitive credentials and system error traces. Overall risk is ${riskLevel}.`;
  }

  if (hasCreds) {
    return `Content contains exposed credentials or secrets. Overall risk is ${riskLevel}.`;
  }

  if (hasPII) {
    return `Content contains personally identifiable information. Overall risk is ${riskLevel}.`;
  }

  return `Content contains security-relevant patterns. Overall risk is ${riskLevel}.`;
}

module.exports = { generateInsights, generateSummary };