// app/api/auth/register/route.js
import { connectDB } from "@/lib/mongodb";
import User from "@/models/User";
import { hashPassword } from "@/lib/hash";

export async function POST(req) {
  try {
    const { name, email, password } = await req.json();
    if (!email || !password) {
      return new Response(JSON.stringify({ message: "Email and password required" }), { status: 400 });
    }

    await connectDB();

    const existing = await User.findOne({ email });
    if (existing) {
      return new Response(JSON.stringify({ message: "User already exists" }), { status: 409 });
    }

    const hashed = await hashPassword(password);
    const newUser = new User({
      name,
      email,
      password: hashed,
    });
    await newUser.save();

    return new Response(JSON.stringify({ message: "User registered successfully" }), { status: 201 });
  } catch (err) {
    console.error("Register error:", err);
    return new Response(JSON.stringify({ message: "Internal server error" }), { status: 500 });
  }
}
