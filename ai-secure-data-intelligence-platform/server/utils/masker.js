function maskSensitiveContent(content) {
  return content
    .replace(/\b[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}\b/gi, "[MASKED_EMAIL]")
    .replace(
      /\b(?:\+?\d{1,3}[-.\s]?)?(?:\d{10}|\d{3}[-.\s]\d{3}[-.\s]\d{4})\b/g,
      "[MASKED_PHONE]"
    )
    .replace(/\b(sk-[a-zA-Z0-9\-_]+)\b/gi, "[MASKED_API_KEY]")
    .replace(
      /\b(password|passwd|pwd)\s*[:=]\s*['"]?([^\s'"]+)['"]?/gi,
      "$1=[MASKED_PASSWORD]"
    )
    .replace(
      /\b(token|access_token|auth_token|bearer)\s*[:=]\s*['"]?([a-zA-Z0-9\-_.]+)['"]?/gi,
      "$1=[MASKED_TOKEN]"
    )
    .replace(
      /\b(secret|client_secret|private_key)\s*[:=]\s*['"]?([^\s'"]+)['"]?/gi,
      "$1=[MASKED_SECRET]"
    );
}

module.exports = { maskSensitiveContent };