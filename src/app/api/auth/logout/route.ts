import { sessionService } from "@/server/auth/session.service";
import { apiResponse } from "@/server/http/response";

export async function POST() {
  const response = apiResponse.ok({});
  response.cookies.delete(sessionService.cookieName);
  return response;
}
