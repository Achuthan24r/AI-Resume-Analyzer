import mongoose from "mongoose";

const ResumeSchema = new mongoose.Schema({
  originalText: String,
  skills: [String],
  missingSkills: [String],
  atsScore: Number,
  suggestions: [String],
  createdAt: {
    type: Date,
    default: Date.now
  }
});

export default mongoose.models.Resume ||
  mongoose.model("Resume", ResumeSchema);
