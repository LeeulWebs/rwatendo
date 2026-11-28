import { NextResponse } from "next/server";
import { db } from "@/lib/db";

export async function GET() {
  try {
    const badges = await db.trustBadge.findMany({
      orderBy: { order: "asc" },
    });
    return NextResponse.json({ success: true, badges });
  } catch (error) {
    console.error("Failed to fetch trust badges:", error);
    return NextResponse.json(
      { success: false, error: "Failed to fetch badges", badges: [] },
      { status: 500 }
    );
  }
}
