const mongoose = require("mongoose");

const UserSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
  },
  email: {
    type: String,
    required: true,
    unique: true,
  },
  password: {
    type: String,
    required: true,
  },
  aptitudeScore: {
    type: Number,
    default: 0,
  },
  codingSolved: {
    type: Number,
    default: 0,
  },
  testHistory: [
    {
      testType: String,
      score: Number,
      totalQuestions: Number,
      date: { type: Date, default: Date.now },
    },
  ],
  solvedProblems: [{
    problemId: String,
    solvedAt: { type: Date, default: Date.now },
  }],
});

module.exports = mongoose.model("User", UserSchema);
