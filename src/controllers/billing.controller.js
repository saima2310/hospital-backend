// billing.controller.js
import { supabase } from "../config/supabase.js";

export const updateBillStatus = async (req, res) => {
  try {
    const { bill_id } = req.params;
    const { status } = req.body;
    if (status !== "paid") return res.status(400).json({ message: "Only 'paid' status allowed" });

    const { data, error } = await supabase.from("bills").update({ status }).eq("id", bill_id).select().single();
    if (error) return res.status(400).json({ message: error.message });
    if (!data) return res.status(404).json({ message: "Bill not found" });

    res.json({ message: "Bill marked as paid", bill: data });

  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
};

export const getMyBills = async (req, res) => {
  try {
    if (req.user.role !== "patient") return res.status(403).json({ message: "Only patients can view their bills" });
    const { data: patient } = await supabase.from("patients").select("id").eq("user_id", req.user.id).single();
    if (!patient) return res.status(404).json({ message: "Patient profile not found" });

    const { data, error } = await supabase.from("bills").select("*").eq("patient_id", patient.id);
    if (error) return res.status(400).json({ message: error.message });

    res.json({ bills: data });

  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
};

export const getAllBills = async (req, res) => {
  try {
    const { data, error } = await supabase.from("bills").select("*");
    if (error) return res.status(400).json({ message: error.message });
    res.json({ bills: data });

  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
};

export const getRevenueReport = async (req, res) => {
  try {
    const { data: bills } = await supabase.from("bills").select("*");

    const paidBills = bills.filter(b => b.status === "paid");
    const pendingBills = bills.filter(b => b.status === "pending");
    const totalRevenue = paidBills.reduce((sum, b) => sum + Number(b.amount), 0);
    const totalPendingAmount = pendingBills.reduce((sum, b) => sum + Number(b.amount), 0);

    res.json({
      totalBills: bills.length,
      totalPaidBills: paidBills.length,
      totalPendingBills: pendingBills.length,
      totalRevenue,
      totalPendingAmount
    });

  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
};