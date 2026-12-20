import { NextRequest } from "next/server";
import { sessionService } from "@/server/auth/session.service";
import { apiResponse } from "@/server/http/response";
import { settingsService } from "@/server/settings/settings.service";
import { updateSettingsSchema } from "@/shared/schemas/settings.schema";

export async function GET() {
  try {
    return apiResponse.ok({ settings: settingsService.getSettings() });
  } catch (error) {
    console.error("GET /api/settings error:", error);
    return apiResponse.serverError("Failed to load settings");
  }
}

export async function PUT(request: NextRequest) {
  const authError = await sessionService.requireAdmin();
  if (authError) return authError;

  try {
    const body = await request.json();
    const parsed = updateSettingsSchema.safeParse(body?.settings ?? body);
    if (!parsed.success) {
      return apiResponse.badRequest(parsed.error.issues[0]?.message ?? "Invalid settings");
    }

    const settings = settingsService.updateSettings(parsed.data);
    return apiResponse.ok({ settings });
  } catch (error) {
    console.error("PUT /api/settings error:", error);
    return apiResponse.serverError("Failed to save settings");
  }
}
