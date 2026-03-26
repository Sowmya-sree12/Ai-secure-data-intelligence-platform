function analyzeLogPatterns(lines, findings) {
  const extraInsights = [];
  const failedLogins = findings.filter((item) => item.type === "failed_login");
  const stackTraces = findings.filter((item) => item.type === "stack_trace");

  const ipMap = {};
  lines.forEach((line) => {
    const match = line.text.match(/\b(?:\d{1,3}\.){3}\d{1,3}\b/);
    if (match) {
      const ip = match[0];
      ipMap[ip] = (ipMap[ip] || 0) + 1;
    }
  });

  if (failedLogins.length >= 3) {
    extraInsights.push("Multiple failed login attempts detected");
  }

  if (stackTraces.length > 0) {
    extraInsights.push("System error traces found in logs");
  }

  const suspiciousIPs = Object.entries(ipMap)
    .filter(([, count]) => count >= 3)
    .map(([ip]) => ip);

  if (suspiciousIPs.length > 0) {
    extraInsights.push(`Repeated activity detected from IP(s): ${suspiciousIPs.join(", ")}`);
  }

  return {
    failedLoginCount: failedLogins.length,
    stackTraceCount: stackTraces.length,
    suspiciousIPs,
    extraInsights,
  };
}

module.exports = { analyzeLogPatterns };