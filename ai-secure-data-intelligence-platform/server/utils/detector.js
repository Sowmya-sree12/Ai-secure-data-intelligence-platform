const patterns = {
  email: /\b[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}\b/i,
  phone: /\b(?:\+?\d{1,3}[-.\s]?)?(?:\d{10}|\d{3}[-.\s]\d{3}[-.\s]\d{4})\b/,
  api_key:
    /\b(?:sk-[a-zA-Z0-9\-_]+|api[_-]?key\s*[:=]\s*['"]?[a-zA-Z0-9\-_]+['"]?)\b/i,
  password:
    /\b(?:password|passwd|pwd)\s*[:=]\s*['"]?([^\s'"]+)['"]?/i,
  token:
    /\b(?:token|access_token|auth_token|bearer)\s*[:=]\s*['"]?([a-zA-Z0-9\-_.]+)['"]?/i,
  stack_trace:
    /\b(?:Exception|Traceback|NullPointerException|Stack trace|at\s+\S+\.\S+:\d+)\b/i,
  hardcoded_secret:
    /\b(?:secret|client_secret|private_key)\s*[:=]\s*['"]?([^\s'"]+)['"]?/i,
  failed_login:
    /\b(?:failed login|invalid password|authentication failed|login failed)\b/i,
  ip_address: /\b(?:\d{1,3}\.){3}\d{1,3}\b/,
};

function detectFindings(lines) {
  const findings = [];

  for (const line of lines) {
    const text = line.text;

    const emailMatch = text.match(patterns.email);
    if (emailMatch) {
      findings.push({
        type: "email",
        value: emailMatch[0],
        risk: "low",
        line: line.lineNumber,
        message: "Email found",
      });
    }

    const phoneMatch = text.match(patterns.phone);
    if (phoneMatch) {
      findings.push({
        type: "phone",
        value: phoneMatch[0],
        risk: "low",
        line: line.lineNumber,
        message: "Phone number found",
      });
    }

    const apiKeyMatch = text.match(patterns.api_key);
    if (apiKeyMatch) {
      findings.push({
        type: "api_key",
        value: apiKeyMatch[0],
        risk: "high",
        line: line.lineNumber,
        message: "API key detected",
      });
    }

    const passwordMatch = text.match(patterns.password);
    if (passwordMatch) {
      findings.push({
        type: "password",
        value: passwordMatch[1] || passwordMatch[0],
        risk: "critical",
        line: line.lineNumber,
        message: "Password exposed",
      });
    }

    const tokenMatch = text.match(patterns.token);
    if (tokenMatch) {
      findings.push({
        type: "token",
        value: tokenMatch[1] || tokenMatch[0],
        risk: "high",
        line: line.lineNumber,
        message: "Token detected",
      });
    }

    const traceMatch = text.match(patterns.stack_trace);
    if (traceMatch) {
      findings.push({
        type: "stack_trace",
        value: traceMatch[0],
        risk: "medium",
        line: line.lineNumber,
        message: "Stack trace or exception found",
      });
    }

    const secretMatch = text.match(patterns.hardcoded_secret);
    if (secretMatch) {
      findings.push({
        type: "hardcoded_secret",
        value: secretMatch[1] || secretMatch[0],
        risk: "critical",
        line: line.lineNumber,
        message: "Hardcoded secret detected",
      });
    }

    const failedMatch = text.match(patterns.failed_login);
    if (failedMatch) {
      findings.push({
        type: "failed_login",
        value: failedMatch[0],
        risk: "medium",
        line: line.lineNumber,
        message: "Failed login pattern detected",
      });
    }

    const ipMatch = text.match(patterns.ip_address);
    if (ipMatch && /failed|error|attack|unauthorized|denied/i.test(text)) {
      findings.push({
        type: "ip_address",
        value: ipMatch[0],
        risk: "medium",
        line: line.lineNumber,
        message: "Suspicious IP-related activity",
      });
    }

    if (/debug=true|debug mode|verbose error/i.test(text)) {
      findings.push({
        type: "suspicious_pattern",
        value: text,
        risk: "medium",
        line: line.lineNumber,
        message: "Debug leak detected",
      });
    }
  }

  return findings;
}

module.exports = { detectFindings };