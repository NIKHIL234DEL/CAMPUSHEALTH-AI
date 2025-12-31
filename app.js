import express from "express";
import cors from "cors";

import authRoutes from "./routes/auth.routes.js";
import triageRoutes from "./routes/triage.routes.js";
import healthCaseRoutes from "./routes/healthCase.routes.js";
import wellnessRoutes from "./routes/wellness.routes.js";

import errorMiddleware from "./middlewares/error.middleware.js";

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/auth", authRoutes);
app.use("/api/triage", triageRoutes);
app.use("/api/cases", healthCaseRoutes);
app.use("/api/wellness", wellnessRoutes);

app.get("/", (req, res) => {
  res.status(200).json({ message: "CampusHealth AI backend is running" });
});

app.use(errorMiddleware);

export default app;
