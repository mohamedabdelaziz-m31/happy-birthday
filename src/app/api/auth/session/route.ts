import { NextResponse } from "next/server";
import { sessionService } from "@/server/auth/session.service";

export async function GET() {
  const loggedIn = await sessionService.isAuthenticated();
  return NextResponse.json({ logged_in: loggedIn });
}
