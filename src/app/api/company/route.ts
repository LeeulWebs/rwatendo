import { NextResponse } from "next/server";
import { db } from "@/lib/db";

export async function GET() {
  try {
    const company = await db.companyInfo.findFirst();
    if (!company) {
      return NextResponse.json(
        { success: false, error: "Company info not found" },
        { status: 404 }
      );
    }
    return NextResponse.json({ success: true, company });
  } catch (error) {
    console.error("Failed to fetch company info:", error);
    return NextResponse.json(
      { success: false, error: "Failed to fetch company info" },
      { status: 500 }
    );
  }
}
