// inventory.controller.js
import { supabase } from "../config/supabase.js";

export const addInventoryItem = async (req, res) => {
  try {
    if (req.user.role !== "admin") return res.status(403).json({ message: "Only admin can add items" });
    const { item_name, quantity, threshold } = req.body;
    const { data, error } = await supabase.from("inventory").insert([{ item_name, quantity, threshold }]).select().single();
    if (error) return res.status(400).json({ message: error.message });
    res.status(201).json({ message: "Item added", item: data });
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
};

export const updateInventoryStock = async (req, res) => {
  try {
    if (req.user.role !== "admin") return res.status(403).json({ message: "Only admin can update stock" });
    const { id } = req.params;
    const { quantity } = req.body;
    const { data, error } = await supabase.from("inventory").update({ quantity }).eq("id", id).select().single();
    if (error) return res.status(400).json({ message: error.message });
    res.json({ message: "Stock updated", item: data });
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
};

export const getAllInventory = async (req, res) => {
  try {
    const { data, error } = await supabase.from("inventory").select("*");
    if (error) return res.status(400).json({ message: error.message });
    const formatted = data.map(i => ({ ...i, low_stock: i.quantity <= i.threshold }));
    res.json({ inventory: formatted });
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
};

export const deleteInventoryItem = async (req, res) => {
  try {
    if (req.user.role !== "admin") return res.status(403).json({ message: "Only admin can delete item" });
    const { id } = req.params;
    const { error } = await supabase.from("inventory").delete().eq("id", id);
    if (error) return res.status(400).json({ message: error.message });
    res.json({ message: "Item deleted" });
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
};

export const getLowStock = async (req, res) => {
  try {
    const { data } = await supabase.from("inventory").select("*");
    const lowStockItems = data.filter(i => i.quantity <= i.threshold);
    res.json({ low_stock_items: lowStockItems });
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
};