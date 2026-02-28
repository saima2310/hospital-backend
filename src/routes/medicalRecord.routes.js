import express from "express";
import { protect } from "../middleware/auth.middleware.js";
import { authorizeRoles } from "../middleware/role.middleware.js";

import {
  createMedicalRecord,
  getMedicalRecords,
  getMedicalRecordById,
  deleteMedicalRecord,
} from "../controllers/medicalRecord.controller.js";

const router = express.Router();

router.post("/", protect, authorizeRoles("doctor"), createMedicalRecord);
router.get("/", protect, authorizeRoles("doctor"), getMedicalRecords);
router.get("/:id", protect, authorizeRoles("doctor"), getMedicalRecordById);
router.delete("/:id", protect, authorizeRoles("doctor"), deleteMedicalRecord);

export default router;