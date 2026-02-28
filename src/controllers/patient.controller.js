// doctor.controller.js
import { supabase } from "../config/supabase.js";

export const createPatientProfile = async (req, res) => {
  try {
    if (req.user.role !== "patient") return res.status(403).json({ message: "Only patients can create profile" });
    const { dob, gender, phone, address, medical_history } = req.body;

    const { data, error } = await supabase.from("patients").insert([{
      user_id: req.user.id, dob, gender, phone, address, medical_history
    }]).select();

    if (error) return res.status(400).json({ message: error.message });
    res.status(201).json({ message: "Patient profile created successfully", data });

  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
};