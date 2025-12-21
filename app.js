import express from "express";
import cors from "cors";
import mongoose from "mongoose";
import dotenv from "dotenv";
import authRoutes from "./routes/authRoutes.js";

dotenv.config();
const app = express();

app.use(cors({ origin: "http://localhost:5174", credentials: true }));
app.use(express.json());

// ROUTES
app.use("/api/auth", authRoutes);

// ADMIN DASHBOARD EXAMPLE
import { authMiddleware } from "./middleware/authMiddleware.js"; // create middleware file
app.get("/api/admin/dashboard", authMiddleware, (req, res) => {
  if (req.user.role !== "admin")
    return res.status(403).json({ error: "Access denied" });

  res.json({ message: `Welcome admin ${req.user.fullName}` });
});

// CONNECT DB + START SERVER
mongoose.connect(process.env.MONGO_URI)
  .then(() => {
    console.log("✅ MongoDB connected");
    app.listen(process.env.PORT || 3000, () =>
      console.log("🚀 Server running on port 3000")
    );
  })
  .catch(err => console.error("❌ MongoDB error:", err));
