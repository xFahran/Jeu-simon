import { Request, Response } from "express";
import bcrypt from "bcrypt";
import { initDB } from "../db";
import { User } from "../models/user.model";

export class AuthController {
  static async register(req: Request, res: Response) {
    const { username, password, confirmPassword } = req.body;
    if (!username || !password || password !== confirmPassword) {
      return res.status(400).json({ error: "Invalid input" });
    }
    const db = await initDB();
    const hashed = await bcrypt.hash(password, 10);

    try {
      const result = await db.run(
        "INSERT INTO users (username, password) VALUES (?, ?)",
        username,
        hashed
      );
      // Auto-login après inscription
      req.session.userId = result.lastID;
      // Création score initial
      await db.run("INSERT INTO scores (user_id, best_score) VALUES (?, ?)", result.lastID, 0);
      res.json({ success: true });
    } catch (e) {
      res.status(400).json({ error: "Username already exists" });
    }
  }

  static async login(req: Request, res: Response) {
    const { username, password } = req.body;
    const db = await initDB();
    const user = await db.get<User>("SELECT * FROM users WHERE username = ?", username);
    if (!user) return res.status(400).json({ error: "User not found" });

    const match = await bcrypt.compare(password, user.password);
    if (!match) return res.status(400).json({ error: "Wrong password" });

    req.session.userId = user.id;
    res.json({ success: true });
  }

  static async logout(req: Request, res: Response) {
    req.session.destroy(() => res.json({ success: true }));
  }

  static async me(req: Request, res: Response) {
    if (!req.session.userId) return res.json({ user: null });
    const db = await initDB();
    const user = await db.get<User>("SELECT id, username FROM users WHERE id = ?", req.session.userId);
    res.json({ user });
  }
}
