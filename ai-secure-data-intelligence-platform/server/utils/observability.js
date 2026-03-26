function getObservability(startTime, lines, findings, inputType) {
  return {
    processing_time_ms: Date.now() - startTime,
    lines_scanned: lines.length,
    findings_count: findings.length,
    input_type: inputType,
    timestamp: new Date().toISOString(),
  };
}

module.exports = { getObservability };