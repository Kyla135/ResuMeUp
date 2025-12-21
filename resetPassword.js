import mongoose from "mongoose";
import bcrypt from "bcryptjs";
import dotenv from "dotenv";
import User from "./models/User.js"; // make sure the path is correct

dotenv.config();

async function resetPassword() {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("✅ MongoDB connected");

    const user = await User.findOne({ email: "bellen@example.com" });
    if (!user) return console.log("User not found");

    const hashedPassword = await bcrypt.hash("bellen123", 10); // new password
    user.password = hashedPassword;
    await user.save();

    console.log("✅ Password hashed and saved!");
    process.exit();
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
}

resetPassword();
