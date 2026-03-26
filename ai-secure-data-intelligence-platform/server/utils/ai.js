async function getAIInsights(content) {
  try {
    const response = await openai.chat.completions.create({
      model: "gpt-4o-mini", // fast + cheap
      messages: [
        {
          role: "system",
          content:
            "You are a cybersecurity AI that analyzes logs and detects sensitive data, risks, and anomalies.",
        },
        {
          role: "user",
          content: `Analyze this log and give:
1. Summary
2. Key risks
3. Insights

Log:
${content}`,
        },
      ],
    });

    return response.choices[0].message.content;
  } catch (err) {
    console.error("OpenAI Error:", err.message);
    return "AI analysis failed.";
  }
}