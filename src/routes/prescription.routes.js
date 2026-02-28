import express from "express";
import { protect } from "../middleware/auth.middleware.js";
import { authorizeRoles } from "../middleware/role.middleware.js";
import { createPrescription } from "../controllers/prescription.controller.js";

const router = express.Router();

// Only doctor can create prescription
router.post(
  "/:record_id",
  protect,
  authorizeRoles("doctor"),
  createPrescription
);

export default router;