import { NextResponse } from "next/server";
import { getDashboardStatsData } from "@/lib/server-data";

export async function GET() {
  const stats = await getDashboardStatsData();

  return NextResponse.json({
    success: true,
    data: stats,
    timestamp: new Date().toISOString(),
  });
}
