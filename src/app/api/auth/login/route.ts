import { NextRequest } from "next/server";
import { sessionService } from "@/server/auth/session.service";
import { apiResponse } from "@/server/http/response";
import { loginSchema } from "@/shared/schemas/auth.schema";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const parsed = loginSchema.safeParse(body);
    if (!parsed.success) {
      return apiResponse.badRequest("Password is required");
    }

    if (!sessionService.verifyPassword(parsed.data.password)) {
      return apiResponse.unauthorized("Incorrect password");
    }

    const response = apiResponse.ok({});
    response.cookies.set(
      sessionService.cookieName,
      sessionService.createToken(),
      sessionService.cookieOptions
    );
    return response;
  } catch (error) {
    console.error("POST /api/auth/login error:", error);
    return apiResponse.serverError("Authentication failed");
  }
}
