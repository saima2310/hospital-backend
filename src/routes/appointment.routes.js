import express from "express";
import { protect } from "../middleware/auth.middleware.js";
import {
  bookAppointment,
  getDoctorAppointments,
  updateAppointmentStatus,
} from "../controllers/appointment.controller.js";

const router = express.Router();

// Patient books appointment
router.post("/book", protect, bookAppointment);

// Doctor gets appointments
router.get("/doctor", protect, getDoctorAppointments);

// Doctor updates appointment status
router.put("/:appointment_id/status", protect, updateAppointmentStatus);

export default router;