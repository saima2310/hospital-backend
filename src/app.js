// app.js
import express from "express";
import cors from "cors";

import authRoutes from "./routes/auth.routes.js";
import adminRoutes from "./routes/admin.routes.js";
import doctorRoutes from "./routes/doctor.routes.js";
import patientRoutes from "./routes/patient.routes.js";
import appointmentRoutes from "./routes/appointment.routes.js";
import medicalRecordRoutes from "./routes/medicalRecord.routes.js";
import prescriptionRoutes from "./routes/prescription.routes.js";
import billingRoutes from "./routes/billing.routes.js";
import inventoryRoutes from "./routes/inventory.routes.js";

import { protect } from "./middleware/auth.middleware.js";

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/auth", authRoutes);
app.use("/api/admin", adminRoutes);
app.use("/api/doctors", doctorRoutes);
app.use("/api/patients", patientRoutes);
app.use("/api/appointments", appointmentRoutes);
app.use("/api/medical-records", medicalRecordRoutes);
app.use("/api/prescriptions", prescriptionRoutes);
app.use("/api/bills", billingRoutes);
app.use("/api/inventory", inventoryRoutes);

app.get("/api/test", protect, (req, res) => {
  res.json({ message: "Protected route working", user: req.user });
});

app.get("/", (req, res) => {
  res.json({ message: "Hospital Backend Running" });
});

export default app;