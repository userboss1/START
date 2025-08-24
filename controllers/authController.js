import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { get } from "../mongoDb/mongoConfig.js";
import { collection } from "../mongoDb/collection.js";

export const signup = async (req, res) => {
  try {
    const db = get();
    const { name, email, password } = req.body;

    const existingUser = await db.collection(collection.users).findOne({ email });
    if (existingUser) {
      return res.status(400).json({ success: false, message: "User already exists" });
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    await db.collection(collection.users).insertOne({ name, email, password: hashedPassword });

    res.status(201).json({ success: true, message: "Signup successful" });
  } catch (error) {
    res.status(500).json({ success: false, message: "Server error" });
  }
};

export const login = async (req, res) => {
  try {
    const db = get();
    const { email, password } = req.body;

    const user = await db.collection(collection.users).findOne({ email });
    console.log({db})
    if (!user) return res.status(400).json({ success: false, message: "Invalid credentials" });

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) return res.status(400).json({ success: false, message: "Invalid credentials" });

    const token = jwt.sign(
      { id: user._id, email: user.email },
      process.env.JWT_SECRET,
      { expiresIn: "1h" }
    );

    res.json({ success: true, message: "Login successful", token });
  } catch (error) {
    res.status(500).json({ success: false, message: "Server error" });
  }
};
