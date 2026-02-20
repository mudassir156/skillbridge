// src/lib/auth/middleware.ts
import { NextRequest, NextResponse } from "next/server";
import { verifyToken } from "./jwt";

export const withAuth = async (
  req: NextRequest,
  handler: (req: NextRequest, userId: string) => Promise<NextResponse>
) => {
  try {
    const authHeader = req.headers.get("authorization");
    if (!authHeader?.startsWith("Bearer ")) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const token = authHeader.slice(7);
    const payload = verifyToken(token);

    if (!payload) {
      return NextResponse.json({ error: "Invalid token" }, { status: 401 });
    }

    return handler(req, payload.userId);
  } catch (error) {
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
};

export const withRole = async (
  req: NextRequest,
  requiredRole: string,
  handler: (req: NextRequest, userId: string) => Promise<NextResponse>
) => {
  try {
    const authHeader = req.headers.get("authorization");
    if (!authHeader?.startsWith("Bearer ")) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const token = authHeader.slice(7);
    const payload = verifyToken(token);

    if (!payload || payload.role !== requiredRole) {
      return NextResponse.json({ error: "Forbidden" }, { status: 403 });
    }

    return handler(req, payload.userId);
  } catch (error) {
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
};
