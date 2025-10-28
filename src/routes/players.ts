import { Router } from "express";
import { auth } from "../middleware/auth";
import { requireRole } from "../middleware/requireRole";

const router = Router();

router.get("/", auth, requireRole(["admin", "staff"]), async (_req, res) => {
  res.json([
    {
      id: 12,
      name: "John Carter",
      cash: 2500,
      bank: 12000,
      job: "police",
      job_grade: 3,
      last_seen: "2025-10-27T21:12:00Z",
    },
  ]);
});

router.patch("/:id/job", auth, requireRole(["admin", "staff"]), async (req, res) => {
  const { id } = req.params;
  const { job, grade, reason } = req.body;

  if (!job || !reason) {
    return res.status(400).json({ error: "missing_field", details: "job and reason required" });
  }

  return res.json({ ok: true, player_id: id, new_job: job, new_grade: grade ?? 0 });
});

export default router;
