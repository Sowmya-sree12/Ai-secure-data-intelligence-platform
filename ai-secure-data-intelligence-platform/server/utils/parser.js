function parseContent(content) {
  return content.split(/\r?\n/).map((line, index) => ({
    lineNumber: index + 1,
    text: line,
  }));
}

module.exports = { parseContent };