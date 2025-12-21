import express from "express";
import dotenv from "dotenv";
import mongoose from "mongoose";
import cors from "cors";
import userRoutes from "./routes/userRoutes.js"; // If you already have user routes
import resumeRoutes from "./routes/resumeRoutes.js"; // If you already have resume routes
import multer from "multer";

dotenv.config();

const app = express();

// Middleware to parse JSON
app.use(express.json());

// Enable Cross-Origin Resource Sharing
app.use(
  cors({
    origin: "http://localhost:5174",
    methods: ["GET", "POST", "PUT", "DELETE"],
    allowedHeaders: ["Content-Type", "Authorization"],
  })
);
app.options(/.*/, cors());

// Set up file uploading using multer (example)
const upload = multer({ dest: "uploads/" });

// Example of adding a file upload route (if needed in your app)
app.post("/api/upload", upload.single('file'), (req, res) => {
  console.log(req.file);
  res.send('File uploaded successfully!');
});

// Connect to MongoDB
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB connected"))
  .catch((err) => console.error("MongoDB connection error:", err));

// Start the server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));