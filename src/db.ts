import sqlite3 from "sqlite3";
import { open, Database } from "sqlite";

let db: Database<sqlite3.Database, sqlite3.Statement>;

export async function initDB(): Promise<Database> {
  if (db) return db;
  db = await open({
    filename: "./data.db",
    driver: sqlite3.Database,
  });

  // Tables Users + Scores
  await db.exec(`
    CREATE TABLE IF NOT EXISTS users (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      username TEXT UNIQUE NOT NULL,
      password TEXT NOT NULL
    );
    CREATE TABLE IF NOT EXISTS scores (
      user_id INTEGER PRIMARY KEY,
      best_score INTEGER DEFAULT 0,
      FOREIGN KEY(user_id) REFERENCES users(id)
    );
  `);

  return db;
}
