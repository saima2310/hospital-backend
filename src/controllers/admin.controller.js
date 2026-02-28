// Admin controller for managing users and inventory
// admin.controller.js
import bcrypt from "bcrypt";
import { supabase } from "../config/supabase.js";

export const createUserByAdmin = async (req, res) => {
  try {
    const { name, email, password, role } = req.body;

    if (!["doctor","patient"].includes(role)) 
      return res.status(400).json({ message: "Admin can only create doctor or patient" });

    const { data: existingUser } = await supabase.from("users").select("*").eq("email", email).single();
    if (existingUser) return res.status(400).json({ message: "User already exists" });

    const hashedPassword = await bcrypt.hash(password, 10);
    const { data, error } = await supabase.from("users").insert([{ name, email, password: hashedPassword, role }]).single();
    if (error) return res.status(400).json({ message: error.message });

    res.status(201).json({ message: "User created successfully by admin", user: data });

  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
};