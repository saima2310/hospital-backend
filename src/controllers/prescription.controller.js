import { supabase } from "../config/supabase.js";

export const createPrescription = async (req, res) => {
  try {
    if (req.user.role !== "doctor")
      return res.status(403).json({ message: "Only doctors can create prescription" });

    const { record_id } = req.params;
    const { medicines, refill_allowed } = req.body;

    // Get doctor profile
    const { data: doctor } = await supabase
      .from("doctors")
      .select("id")
      .eq("user_id", req.user.id)
      .single();

    if (!doctor)
      return res.status(404).json({ message: "Doctor profile not found" });

    // Check record exists AND belongs to this doctor
    const { data: record } = await supabase
      .from("medical_records")
      .select("*")
      .eq("id", record_id)
      .eq("doctor_id", doctor.id)
      .single();

    if (!record)
      return res.status(404).json({ message: "Medical record not found or not authorized" });

    // Update inventory
    for (const med of medicines) {
      const { data: inventoryItem } = await supabase
        .from("inventory")
        .select("*")
        .eq("item_name", med.name)
        .single();

      if (!inventoryItem)
        return res.status(400).json({ message: `${med.name} not found in inventory` });

      if (inventoryItem.quantity < med.quantity)
        return res.status(400).json({ message: `Not enough stock for ${med.name}` });

      await supabase
        .from("inventory")
        .update({ quantity: inventoryItem.quantity - med.quantity })
        .eq("id", inventoryItem.id);
    }

    // Create prescription
    const { data: prescription } = await supabase
      .from("prescriptions")
      .insert([{ record_id, medicines, refill_allowed }])
      .select()
      .single();

    res.status(201).json({
      message: "Prescription created & inventory updated",
      prescription,
    });

  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
};