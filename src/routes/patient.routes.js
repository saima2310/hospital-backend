import express from "express";
import { protect } from "../middleware/auth.middleware.js";
import { createPatientProfile } from "../controllers/patient.controller.js";

const router = express.Router();

router.post("/profile", protect, createPatientProfile);

export default router;