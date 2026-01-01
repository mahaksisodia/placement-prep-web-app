const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

const User = require("./models/User");

const app = express();
app.use(cors());
app.use(express.json());

// 🔐 SECRET KEY (later move to env)
const JWT_SECRET = "supersecretkey";

// 🔗 MongoDB
mongoose
  .connect("mongodb://127.0.0.1:27017/placement_app")
  .then(() => console.log("MongoDB connected"))
  .catch((err) => console.log(err));

// ✅ Test route
app.get("/", (req, res) => {
  res.send("BACKEND WORKING");
});

/* ======================
   AUTH ROUTES
====================== */

// 📝 REGISTER
app.post("/api/register", async (req, res) => {
  console.log("REGISTER API HIT");
  console.log(req.body);
  const { name, email, password } = req.body;

  try {
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ message: "User already exists" });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const user = new User({
      name,
      email,
      password: hashedPassword,
    });

    await user.save();

    res.json({ message: "User registered successfully" });
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
});

// 🔐 LOGIN
app.post("/api/login", async (req, res) => {
  const { email, password } = req.body;

  try {
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(400).json({ message: "Invalid credentials" });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(400).json({ message: "Invalid credentials" });
    }

    const token = jwt.sign(
      { userId: user._id },
      JWT_SECRET,
      { expiresIn: "24h" }
    );

    res.json({
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        aptitudeScore: user.aptitudeScore || 0,
        codingSolved: user.codingSolved || 0,
      },
    });
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
});

/* ======================
   AUTH MIDDLEWARE
====================== */
const authenticateToken = (req, res, next) => {
  const authHeader = req.headers["authorization"];
  const token = authHeader && authHeader.split(" ")[1];

  if (!token) {
    return res.status(401).json({ message: "Access denied" });
  }

  jwt.verify(token, JWT_SECRET, (err, decoded) => {
    if (err) {
      return res.status(403).json({ message: "Invalid token" });
    }
    req.userId = decoded.userId;
    next();
  });
};

/* ======================
   USER ROUTES
====================== */

// Get current user profile
app.get("/api/user", authenticateToken, async (req, res) => {
  try {
    const user = await User.findById(req.userId).select("-password");
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }
    res.json(user);
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
});

// Save aptitude test score
app.post("/api/aptitude/score", authenticateToken, async (req, res) => {
  try {
    const { score, totalQuestions } = req.body;
    const user = await User.findById(req.userId);

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    // Update aptitude score (keep highest)
    if (score > user.aptitudeScore) {
      user.aptitudeScore = score;
    }

    // Add to test history
    user.testHistory.push({
      testType: "aptitude",
      score,
      totalQuestions,
      date: new Date(),
    });

    await user.save();
    res.json({ message: "Score saved successfully", aptitudeScore: user.aptitudeScore });
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
});

// Mark coding problem as solved
app.post("/api/coding/solve", authenticateToken, async (req, res) => {
  try {
    const { problemId } = req.body;
    const user = await User.findById(req.userId);

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    // Check if already solved
    const alreadySolved = user.solvedProblems.some(
      (p) => p.problemId === problemId
    );

    if (!alreadySolved) {
      user.solvedProblems.push({ problemId });
      user.codingSolved = user.solvedProblems.length;
      await user.save();
    }

    res.json({
      message: "Problem marked as solved",
      codingSolved: user.codingSolved,
    });
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
});

// Get leaderboard
app.get("/api/leaderboard", async (req, res) => {
  try {
    const users = await User.find()
      .select("name aptitudeScore codingSolved")
      .sort({ aptitudeScore: -1, codingSolved: -1 })
      .limit(100);

    res.json(users);
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
});

/* ======================
   SERVER START
====================== */

app.listen(8080, () => {
  console.log("SERVER RUNNING ON 8080");
});
