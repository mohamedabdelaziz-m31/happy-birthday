import { DEFAULT_SITE_SETTINGS } from "@/config/constants";
import { getDbClient } from "@/server/db/client";
import type { SiteSettings } from "@/shared/types/domain";

export const settingsRepository = {
  findAll(): SiteSettings {
    const db = getDbClient();
    const rows = db.prepare("SELECT key, value FROM settings").all() as Array<{
      key: string;
      value: string;
    }>;

    const merged: Record<string, string> = { ...DEFAULT_SITE_SETTINGS };
    for (const row of rows) {
      merged[row.key] = row.value;
    }

    return merged as unknown as SiteSettings;
  },

  saveAll(settings: SiteSettings): void {
    const db = getDbClient();
    const upsert = db.prepare("INSERT OR REPLACE INTO settings (key, value) VALUES (?, ?)");

    db.exec("BEGIN");
    try {
      for (const [key, value] of Object.entries(settings)) {
        upsert.run(key, String(value));
      }
      db.exec("COMMIT");
    } catch (error) {
      db.exec("ROLLBACK");
      throw error;
    }
  },
};
