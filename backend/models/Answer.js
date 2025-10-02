import mongoose from "mongoose";

// Flexible schema for any questionnaire
const AnswerSchema = new mongoose.Schema({
  formType: { type: String, required: true },  // e.g. "diet", "exercise"
  answers: { type: Object, required: true },   // stores Q&A
  createdAt: { type: Date, default: Date.now }
});

export default mongoose.model("Answer", AnswerSchema);

