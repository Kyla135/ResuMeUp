// MongoDB connect
const mongoURI = process.env.MONGO_URI;
if (!mongoURI) {
  console.error("❌ MONGO_URI is not defined in .env");
  process.exit(1);
}

// MongoDB connection
mongoose
  .connect(process.env.MONGO_URI) // just pass the URI, no extra options
  .then(() => console.log("✅ MongoDB connected"))
  .catch((err) => console.error("❌ MongoDB connection error:", err));
