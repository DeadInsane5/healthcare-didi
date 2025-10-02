import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import path from "path";
import { fileURLToPath } from "url";
import Answer from "./models/Answer.js";

const app = express();
const PORT = 5000;

// Fix __dirname with ES modules
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, "../public")));

// MongoDB connect
mongoose.connect("mongodb://127.0.0.1:27017/questionnaireDB", {
  useNewUrlParser: true,
  useUnifiedTopology: true,
});
mongoose.connection.on("open", () => console.log("✅ MongoDB connected"));

// POST: Save answers
app.post("/api/answers", async (req, res) => {
  try {
    const { formType, answers } = req.body;
    const entry = new Answer({ formType, answers });
    await entry.save();
    res.json({ message: "Saved successfully!", data: entry });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// GET: Fetch answers by formType
app.get("/api/answers/:formType", async (req, res) => {
  try {
    const docs = await Answer.find({ formType: req.params.formType });
    res.json(docs);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// Start server
app.listen(PORT, () => console.log(`🚀 Server running on http://localhost:${PORT}`));

