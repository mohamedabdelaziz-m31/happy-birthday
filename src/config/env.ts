import path from "node:path";

export const env = {
  get databasePath(): string {
    const fileName = process.env.DATABASE_FILENAME || "database.sqlite";
    return path.join(process.cwd(), "data", fileName);
  },
  get adminPassword(): string {
    return process.env.ADMIN_PASSWORD || "admin";
  },
  get sessionSecret(): string {
    return process.env.SESSION_SECRET || "birthday-app-dev-secret-change-in-prod";
  },
  get isProduction(): boolean {
    return process.env.NODE_ENV === "production";
  },
} as const;
