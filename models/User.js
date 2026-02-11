// models/User.js
import mongoose from "mongoose";

const UserSchema = new mongoose.Schema(
  {
    name: { type: String },
    email: { type: String, required: true, unique: true },
    password: { type: String },
    image: { type: String },
    role: { type: String, default: "user" },
    provider: { type: String, default: "credentials" },
  },
  { timestamps: true }
);

// Prevent recompilation errors in Next.js dev
export default mongoose.models.User || mongoose.model("User", UserSchema);
