import fs from "node:fs";
import path from "node:path";
import { DatabaseSync } from "node:sqlite";
import { DEFAULT_SITE_SETTINGS } from "@/config/constants";
import { env } from "@/config/env";

let instance: DatabaseSync | null = null;

function bootstrapSchema(db: DatabaseSync): void {
  db.exec("PRAGMA journal_mode = WAL;");

  db.exec(`
    CREATE TABLE IF NOT EXISTS messages (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      x REAL,
      y REAL,
      html TEXT,
      rawText TEXT,
      author TEXT,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )
  `);

  db.exec(`
    CREATE TABLE IF NOT EXISTS settings (
      key TEXT PRIMARY KEY,
      value TEXT
    )
  `);

  const row = db.prepare("SELECT COUNT(*) AS count FROM settings").get() as { count: number };
  if (row.count === 0) {
    const stmt = db.prepare("INSERT INTO settings (key, value) VALUES (?, ?)");
    for (const [key, value] of Object.entries(DEFAULT_SITE_SETTINGS)) {
      stmt.run(key, value);
    }
  }
}

export function getDbClient(): DatabaseSync {
  if (!instance) {
    const dbPath = env.databasePath;
    fs.mkdirSync(path.dirname(dbPath), { recursive: true });
    instance = new DatabaseSync(dbPath);
    bootstrapSchema(instance);
  }
  return instance;
}
