const riskWeights = {
  low: 1,
  medium: 3,
  high: 5,
  critical: 8,
};

function calculateRisk(findings, logMeta = {}) {
  let risk_score = findings.reduce((sum, item) => sum + riskWeights[item.risk], 0);

  if (logMeta.failedLoginCount >= 3) {
    risk_score += 4;
  }

  if (logMeta.suspiciousIPs && logMeta.suspiciousIPs.length > 0) {
    risk_score += 3;
  }

  let risk_level = "low";

  if (risk_score >= 15) risk_level = "critical";
  else if (risk_score >= 10) risk_level = "high";
  else if (risk_score >= 5) risk_level = "medium";

  return { risk_score, risk_level };
}

module.exports = { calculateRisk };