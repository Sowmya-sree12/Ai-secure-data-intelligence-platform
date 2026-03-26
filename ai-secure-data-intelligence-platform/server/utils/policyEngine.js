function decidePolicy(riskLevel, maskEnabled) {
  if (riskLevel === "critical") {
    return {
      action: "blocked",
      policy_reason: "Critical secrets or credentials detected in input",
    };
  }

  if (riskLevel === "high") {
    return {
      action: maskEnabled ? "masked" : "blocked",
      policy_reason: maskEnabled
        ? "High-risk data detected, sensitive values were masked"
        : "High-risk data detected",
    };
  }

  if (riskLevel === "medium") {
    return {
      action: maskEnabled ? "masked" : "allowed",
      policy_reason: maskEnabled
        ? "Moderate-risk content detected, masking applied"
        : "Moderate-risk content allowed with warning",
    };
  }

  return {
    action: "allowed",
    policy_reason: "Low-risk content",
  };
}

module.exports = { decidePolicy };