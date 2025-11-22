import { NextResponse } from "next/server";
import { getPopularVideos, YOUTUBE_CHANNEL_HANDLE } from "@/lib/youtube";

export async function GET() {
  try {
    if (!YOUTUBE_CHANNEL_HANDLE) {
      return NextResponse.json({ error: "YouTube Channel Handle not configured" }, { status: 500 });
    }

    const videos = await getPopularVideos(YOUTUBE_CHANNEL_HANDLE);
    return NextResponse.json(videos);
  } catch (error) {
    console.error("Error fetching popular videos:", error);
    return NextResponse.json({ error: "Failed to fetch popular videos" }, { status: 500 });
  }
}
