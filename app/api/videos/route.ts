import { NextResponse } from "next/server";
import { getChannelUploadsPlaylistId, getPlaylistVideos, YOUTUBE_CHANNEL_HANDLE } from "@/lib/youtube";

export async function GET() {
  try {
    if (!YOUTUBE_CHANNEL_HANDLE) {
      return NextResponse.json({ error: "YouTube Channel Handle not configured" }, { status: 500 });
    }

    const uploadsPlaylistId = await getChannelUploadsPlaylistId(YOUTUBE_CHANNEL_HANDLE);
    const videos = await getPlaylistVideos(uploadsPlaylistId);

    return NextResponse.json(videos);
  } catch (error) {
    console.error("Error fetching YouTube videos:", error);
    return NextResponse.json({ error: "Failed to fetch videos" }, { status: 500 });
  }
}
