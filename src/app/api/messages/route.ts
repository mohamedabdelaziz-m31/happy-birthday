import { NextRequest } from "next/server";
import { sessionService } from "@/server/auth/session.service";
import { apiResponse } from "@/server/http/response";
import { messageService } from "@/server/messages/message.service";
import { createMessageSchema, deleteMessageSchema } from "@/shared/schemas/message.schema";

export async function GET() {
  try {
    return apiResponse.ok({ messages: messageService.listMessages() });
  } catch (error) {
    console.error("GET /api/messages error:", error);
    return apiResponse.serverError("Failed to load messages");
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const parsed = createMessageSchema.safeParse(body);
    if (!parsed.success) {
      return apiResponse.badRequest(parsed.error.issues[0]?.message ?? "Invalid input");
    }

    const message = messageService.addMessage(parsed.data);
    return apiResponse.created({ message });
  } catch (error) {
    console.error("POST /api/messages error:", error);
    return apiResponse.serverError("Failed to save message");
  }
}

export async function DELETE(request: NextRequest) {
  const authError = await sessionService.requireAdmin();
  if (authError) return authError;

  try {
    const id = request.nextUrl.searchParams.get("id");
    const parsed = deleteMessageSchema.safeParse({ id });
    if (!parsed.success) {
      return apiResponse.badRequest(parsed.error.issues[0]?.message ?? "Valid ID is required");
    }

    const deleted = messageService.removeMessage(parsed.data.id);
    if (!deleted) return apiResponse.notFound("Message not found");

    return apiResponse.ok({});
  } catch (error) {
    console.error("DELETE /api/messages error:", error);
    return apiResponse.serverError("Failed to delete message");
  }
}
