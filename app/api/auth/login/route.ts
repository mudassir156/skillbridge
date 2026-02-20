// src/app/api/auth/login/route.ts
import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    
    // Mock user - no authentication required, everyone can login
    const mockUser = {
      id: "1",
      email: body.email || "user@example.com",
      username: body.email?.split('@')[0] || "user",
      firstName: "Demo",
      lastName: "User",
      full_name: "Demo User",
      role: "FREELANCER",
      avatar: null,
      bio: "Demo user account",
      skills: ["JavaScript", "React", "Node.js"],
      hourlyRate: 50,
      createdAt: new Date().toISOString(),
    };

    // Mock token
    const mockToken = "mock-jwt-token-" + Date.now();

    return NextResponse.json({
      access: mockToken,
      token: mockToken,
      user: mockUser,
    });
  } catch (error: any) {
    // Even on error, return success with mock data
    return NextResponse.json({
      access: "mock-token",
      token: "mock-token",
      user: {
        id: "1",
        email: "user@example.com",
        username: "user",
        full_name: "Demo User",
        firstName: "Demo",
        lastName: "User",
        role: "FREELANCER",
      },
    });
  }
}
