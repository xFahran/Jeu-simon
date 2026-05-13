import { Request, Response } from "express";
import { initDB } from "../db";

export class ScoreController {
  static async getBestScore(req: Request, res: Response) {
    if (!req.session.userId) return res.status(401).json({ error: "Unauthorized" });
    const db = await initDB();
    const score = await db.get("SELECT * FROM scores WHERE user_id = ?", req.session.userId);
    res.json({ bestScore: score?.best_score ?? 0 });
  }

  static async saveScore(req: Request, res: Response) {
    if (!req.session.userId) return res.status(401).json({ error: "Unauthorized" });
    const { score } = req.body;
    if (typeof score !== "number") return res.status(400).json({ error: "Invalid score" });

    const db = await initDB();
    // update seulement si meilleur
    const current = await db.get("SELECT * FROM scores WHERE user_id = ?", req.session.userId);
    if (!current || score > current.best_score) {
      await db.run("UPDATE scores SET best_score = ? WHERE user_id = ?", score, req.session.userId);
      return res.json({ updated: true, bestScore: score });
    }
    res.json({ updated: false, bestScore: current.best_score });
  }
}
