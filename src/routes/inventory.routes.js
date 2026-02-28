import express from "express";
import { protect } from "../middleware/auth.middleware.js";
import { authorizeRoles } from "../middleware/role.middleware.js";
import { addInventoryItem, updateInventoryStock, getAllInventory, deleteInventoryItem, getLowStock } from "../controllers/inventory.controller.js";

const router = express.Router();

router.post("/", protect, authorizeRoles("admin"), addInventoryItem);
router.put("/:id", protect, authorizeRoles("admin"), updateInventoryStock);
router.get("/low-stock", protect, authorizeRoles("admin"), getLowStock);
router.get("/", protect, authorizeRoles("admin"), getAllInventory);
router.delete("/:id", protect, authorizeRoles("admin"), deleteInventoryItem);

export default router;