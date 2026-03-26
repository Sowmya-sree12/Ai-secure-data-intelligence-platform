require("dotenv").config();
const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const mongoose = require("mongoose");
const analyzeRoutes = require("./routes/analyzeRoutes");

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json({ limit: "10mb" }));
app.use(express.urlencoded({ extended: true }));

app.use("/api/analyze", analyzeRoutes);

app.get("/", (req, res) => {
  res.send("AI Secure Data Intelligence Platform API is running");
});

const PORT = process.env.PORT || 5000;

if (process.env.MONGO_URI) {
  mongoose
    .connect(process.env.MONGO_URI)
    .then(() => console.log("MongoDB connected"))
    .catch((err) => console.log("MongoDB connection failed:", err.message));
}

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});