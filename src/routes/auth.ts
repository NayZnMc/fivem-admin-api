import { Router } from "express";
import jwt from "jsonwebtoken";

const router = Router();

router.post("/login", (req, res) => {
  const { username, password } = req.body;

  if (username === "admin" && password === "admin") {
    const token = jwt.sign(
      { id: 1, username: "admin", role: "admin" },
      process.env.JWT_SECRET || "changeme",
      { expiresIn: "12h" }
    );
    return res.json({ token });
  }

  return res.status(401).json({ error: "bad_credentials" });
});

router.get("/me", (req, res) => {
  res.json({ message: "use /players, /logs, etc." });
});

export default router;
