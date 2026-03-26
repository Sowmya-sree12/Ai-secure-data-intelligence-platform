const express = require("express");
const multer = require("multer");
const { analyzeContent } = require("../controllers/analyzeController");

const router = express.Router();
const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 2 * 1024 * 1024 }, 
});
router.post("/", upload.single("file"), (req, res, next) => {
  if (!req.file && !req.body.content) {
    return res.status(400).json({
      error: "No input provided. Please paste text or upload a file.",
    });
  }
  if (req.file) {
    const allowedTypes = ["text/plain"];
    if (!allowedTypes.includes(req.file.mimetype)) {
      return res.status(400).json({
        error: "Only .txt or .log files are allowed.",
      });
    }
  }
  next();
}, analyzeContent);
module.exports = router;