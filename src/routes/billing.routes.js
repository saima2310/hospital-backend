import express from "express";
import { protect } from "../middleware/auth.middleware.js";
import { authorizeRoles } from "../middleware/role.middleware.js";
import { updateBillStatus, getMyBills, getAllBills, getRevenueReport } from "../controllers/billing.controller.js";

const router = express.Router();

router.put("/:bill_id/status", protect, authorizeRoles("admin"), updateBillStatus);
router.get("/my-bills", protect, authorizeRoles("patient"), getMyBills);
router.get("/", protect, authorizeRoles("admin"), getAllBills);
router.get("/revenue-report", protect, authorizeRoles("admin"), getRevenueReport);

export default router;