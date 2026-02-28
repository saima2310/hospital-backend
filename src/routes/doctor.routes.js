import express from "express";
import { protect } from "../middleware/auth.middleware.js";
import { createDoctorProfile } from "../controllers/doctor.controller.js";

const router = express.Router();

router.post("/profile", protect, createDoctorProfile);

export default router;