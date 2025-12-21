import express from "express";
import jwt from "jsonwebtoken";
import { authMiddleware } from "./authMiddleware.js"; // Make sure this exists

const router = express.Router();

// Admin dashboard route
router.get("/dashboard", authMiddleware, (req, res) => {
  if (req.user.role !== "admin") {
    return res.status(403).json({ error: "Access denied" });
  }
  res.json({ message: `Welcome admin ${req.user.fullName}` });
});

export default router;
