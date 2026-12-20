import { NextResponse } from "next/server";

export const apiResponse = {
  ok<T extends Record<string, unknown>>(data: T) {
    return NextResponse.json({ success: true, ...data }, { status: 200 });
  },
  created<T extends Record<string, unknown>>(data: T) {
    return NextResponse.json({ success: true, ...data }, { status: 201 });
  },
  badRequest(error: string) {
    return NextResponse.json({ success: false, error }, { status: 400 });
  },
  unauthorized(error = "Unauthorized") {
    return NextResponse.json({ success: false, error }, { status: 401 });
  },
  forbidden(error = "Forbidden") {
    return NextResponse.json({ success: false, error }, { status: 403 });
  },
  notFound(error = "Resource not found") {
    return NextResponse.json({ success: false, error }, { status: 404 });
  },
  serverError(error = "Internal server error") {
    return NextResponse.json({ success: false, error }, { status: 500 });
  },
} as const;
