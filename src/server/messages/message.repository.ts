import { getDbClient } from "@/server/db/client";
import type { GuestMessage } from "@/shared/types/domain";

interface InsertMessageRecord {
  x: number;
  y: number;
  html: string;
  rawText: string;
  author: string;
}

function toPlainMessage(row: unknown): GuestMessage {
  return { ...(row as Record<string, unknown>) } as unknown as GuestMessage;
}

export const messageRepository = {
  findAll(): GuestMessage[] {
    const db = getDbClient();
    const rows = db
      .prepare("SELECT id, x, y, html, rawText, author, created_at FROM messages ORDER BY id ASC")
      .all();
    return rows.map(toPlainMessage);
  },

  insert(record: InsertMessageRecord): GuestMessage {
    const db = getDbClient();
    const result = db
      .prepare("INSERT INTO messages (x, y, html, rawText, author) VALUES (?, ?, ?, ?, ?)")
      .run(record.x, record.y, record.html, record.rawText, record.author);

    const created = db
      .prepare("SELECT id, x, y, html, rawText, author, created_at FROM messages WHERE id = ?")
      .get(Number(result.lastInsertRowid));

    return toPlainMessage(created);
  },

  deleteById(id: number): boolean {
    const db = getDbClient();
    const result = db.prepare("DELETE FROM messages WHERE id = ?").run(id);
    return result.changes > 0;
  },
};
