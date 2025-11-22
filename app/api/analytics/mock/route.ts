import { NextResponse } from "next/server";

export async function GET() {
  return NextResponse.json({
    subscribers: 120000,
    views24h: 15000,
    watchTimeHours24h: 310,
    avgViewDuration: "4:12",
    topVideos: [
      { title: "Sample Video 1", views: 5000 },
      { title: "Sample Video 2", views: 3400 },
    ],
    viewsPerHour: [120, 240, 180, 360, 410, 290, 320, 450, 380, 200, 150, 100],
  });
}
