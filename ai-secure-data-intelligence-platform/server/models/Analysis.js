const mongoose = require("mongoose");

const analysisSchema = new mongoose.Schema(
  {
    input_type: String,
    content: String,
    findings: Array,
    risk_score: Number,
    risk_level: String,
    summary: String,
    insights: [String],
    action: String,
    policy_reason: String,
    observability: Object,
  },
  { timestamps: true }
);

module.exports = mongoose.model("Analysis", analysisSchema);