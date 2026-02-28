// appoointment.controller.js
import { supabase } from "../config/supabase.js";

// Patient books an appointment
export const bookAppointment = async (req, res) => {
  try {
    if (req.user.role !== "patient") 
      return res.status(403).json({ message: "Only patients can book appointments" });

    const { doctor_id, appointment_date, appointment_time } = req.body;

    // Get patient profile
    const { data: patient } = await supabase
      .from("patients")
      .select("id")
      .eq("user_id", req.user.id)
      .single();

    if (!patient) return res.status(400).json({ message: "Patient profile not found" });

    // Check doctor exists
    const { data: doctor } = await supabase
      .from("doctors")
      .select("id")
      .eq("id", doctor_id)
      .single();

    if (!doctor) return res.status(400).json({ message: "Doctor not found" });

    // Insert appointment
    const { data, error } = await supabase
      .from("appointments")
      .insert([{ patient_id: patient.id, doctor_id, appointment_date, appointment_time }])
      .select();

    if (error) return res.status(400).json({ message: error.message });

    res.status(201).json({ message: "Appointment booked successfully", data });

  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
};

// Doctor gets all their appointments
export const getDoctorAppointments = async (req, res) => {
  try {
    if (req.user.role !== "doctor")
      return res.status(403).json({ message: "Only doctors can view appointments" });

    const { data: doctor } = await supabase
      .from("doctors")
      .select("id")
      .eq("user_id", req.user.id)
      .single();

    if (!doctor)
      return res.status(400).json({ message: "Doctor profile not found" });

    const { data, error } = await supabase
      .from("appointments")
      .select(`
        id,
        appointment_date,
        appointment_time,
        status,
        patients (
          id,
          user_id
        )
      `)
      .eq("doctor_id", doctor.id)
      .order("appointment_date", { ascending: true });

    if (error)
      return res.status(400).json({ message: error.message });

    res.json({ message: "Doctor appointments fetched successfully", data });

  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
};

// Doctor updates appointment status
export const updateAppointmentStatus = async (req, res) => {
  try {
    const { appointment_id } = req.params;
    const { status } = req.body;

    if (req.user.role !== "doctor") 
      return res.status(403).json({ message: "Only doctors can update appointment status" });

    // Get doctor profile
    const { data: doctor } = await supabase
      .from("doctors")
      .select("id")
      .eq("user_id", req.user.id)
      .single();

    if (!doctor) return res.status(404).json({ message: "Doctor profile not found" });

    // Check appointment belongs to doctor
    const { data: appointment } = await supabase
      .from("appointments")
      .select("*")
      .eq("id", appointment_id)
      .eq("doctor_id", doctor.id)
      .single();

    if (!appointment) 
      return res.status(403).json({ message: "You are not authorized to update this appointment" });

    // Update status
    const { data, error } = await supabase
      .from("appointments")
      .update({ status })
      .eq("id", appointment_id)
      .select();

    if (error) return res.status(400).json({ message: error.message });

    res.json({ message: "Appointment status updated successfully", data });

  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
};