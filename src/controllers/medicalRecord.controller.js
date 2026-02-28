import { supabase } from "../config/supabase.js";

// ================= CREATE MEDICAL RECORD =================
export const createMedicalRecord = async (req, res) => {
  try {
    const { patient_id, diagnosis, treatment, notes } = req.body;

    if (req.user.role !== "doctor") {
      return res.status(403).json({ message: "Only doctors can create medical records" });
    }

    const { data, error } = await supabase
      .from("medical_records")
      .insert([
        {
          patient_id,
          doctor_id: req.user.id,
          diagnosis,
          treatment,
          notes,
        },
      ])
      .select()
      .single();

    if (error) {
      return res.status(500).json({ message: error.message });
    }

    res.status(201).json(data);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// ================= GET ALL RECORDS =================
export const getMedicalRecords = async (req, res) => {
  try {
    let query = supabase.from("medical_records").select("*");

    if (req.user.role === "doctor") {
      query = query.eq("doctor_id", req.user.id);
    }

    if (req.user.role === "patient") {
      query = query.eq("patient_id", req.user.id);
    }

    const { data, error } = await query;

    if (error) {
      return res.status(500).json({ message: error.message });
    }

    res.json(data);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// ================= GET SINGLE RECORD =================
export const getMedicalRecordById = async (req, res) => {
  try {
    const { id } = req.params;

    const { data, error } = await supabase
      .from("medical_records")
      .select("*")
      .eq("id", id)
      .single();

    if (error) {
      return res.status(404).json({ message: "Record not found" });
    }

    res.json(data);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// ================= DELETE RECORD =================
export const deleteMedicalRecord = async (req, res) => {
  try {
    const { id } = req.params;

    if (req.user.role !== "doctor") {
      return res.status(403).json({ message: "Only doctors can delete records" });
    }

    const { error } = await supabase
      .from("medical_records")
      .delete()
      .eq("id", id);

    if (error) {
      return res.status(500).json({ message: error.message });
    }

    res.json({ message: "Record deleted successfully" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};