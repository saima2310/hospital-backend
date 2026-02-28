// doctor.controller.js
import { supabase } from "../config/supabase.js";

export const createDoctorProfile = async (req, res) => {
  try {
    if (req.user.role !== "doctor") return res.status(403).json({ message: "Only doctors can create profile" });
    const { specialization, experience_years, consultation_fee } = req.body;

    const { data, error } = await supabase.from("doctors").insert([{
      user_id: req.user.id, specialization, experience_years, consultation_fee
    }]).select();

    if (error) return res.status(400).json({ message: error.message });
    res.status(201).json({ message: "Doctor profile created successfully", data });

  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
};