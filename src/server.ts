import express from "express";
import cors from "cors";
import authRoutes from "./routes/auth";
import playerRoutes from "./routes/players";
import logsRoutes from "./routes/logs";
import policeRoutes from "./routes/police";

const app = express();

app.use(cors());
app.use(express.json());

app.get("/health", (_req, res) => {
  res.json({ ok: true, env: "production" });
});

app.use("/auth", authRoutes);
app.use("/players", playerRoutes);
app.use("/logs", logsRoutes);
app.use("/police", policeRoutes);

app.use((_req, res) => {
  res.status(404).json({ error: "not_found" });
});

const PORT = process.env.PORT || 3001;
app.listen(PORT, () => {
  console.log(`[FiveM API] running on :${PORT}`);
});
