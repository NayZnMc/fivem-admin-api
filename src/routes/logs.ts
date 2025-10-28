import { Router } from "express";
import { auth } from "../middleware/auth";
import { requireRole } from "../middleware/requireRole";

const router = Router();

router.get("/moderation", auth, requireRole(["admin"]), async (_req, res) => {
  res.json([
    {
      id: 99,
      staff: "admin",
      target: "John Carter",
      action_type: "money_add",
      details: { amount: 5000, reason: "compensation bug banque" },
      created_at: "2025-10-27T20:45:00Z",
    },
  ]);
});

export default router;
