import express from "express";
import { protect } from "../middleware/auth.middleware.js";
import { authorizeRoles } from "../middleware/role.middleware.js";
import { createUserByAdmin } from "../controllers/admin.controller.js";

const router = express.Router();

router.post("/create-user", protect, authorizeRoles("admin"), createUserByAdmin);

export default router;