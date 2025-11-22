import { NextResponse } from "next/server";
import { getChannelStats, YOUTUBE_CHANNEL_HANDLE } from "@/lib/youtube";

export async function GET() {
  try {
    if (!YOUTUBE_CHANNEL_HANDLE) {
      return NextResponse.json({ error: "YouTube Channel Handle not configured" }, { status: 500 });
    }

    const stats = await getChannelStats(YOUTUBE_CHANNEL_HANDLE);
    return NextResponse.json(stats);
  } catch (error) {
    console.error("Error fetching channel stats:", error);
    return NextResponse.json({ error: "Failed to fetch stats" }, { status: 500 });
  }
}
