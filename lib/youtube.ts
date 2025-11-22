export const YOUTUBE_API_KEY = process.env.YOUTUBE_API_KEY;
export const YOUTUBE_CHANNEL_HANDLE = process.env.YOUTUBE_CHANNEL_HANDLE;

const BASE_URL = "https://www.googleapis.com/youtube/v3";

export interface YouTubeVideo {
  id: string;
  title: string;
  thumbnail: string;
  publishedAt: string;
  viewCount?: string;
}

export interface ChannelStats {
  subscriberCount: string;
  viewCount: string;
  videoCount: string;
}

export async function getChannelStats(handle: string): Promise<ChannelStats> {
  const res = await fetch(
    `${BASE_URL}/channels?part=statistics&forHandle=${handle}&key=${YOUTUBE_API_KEY}`,
    { next: { revalidate: 3600 } } // Cache for 1 hour
  );
  const data = await res.json();

  if (!data.items || data.items.length === 0) {
    throw new Error("Channel not found");
  }

  return {
    subscriberCount: data.items[0].statistics.subscriberCount,
    viewCount: data.items[0].statistics.viewCount,
    videoCount: data.items[0].statistics.videoCount,
  };
}

export async function getPopularVideos(handle: string, maxResults = 10) {
  // First get channel ID
  const channelRes = await fetch(
    `${BASE_URL}/channels?part=id&forHandle=${handle}&key=${YOUTUBE_API_KEY}`,
    { next: { revalidate: 86400 } } // Cache channel ID for 24 hours
  );
  const channelData = await channelRes.json();
  
  if (!channelData.items || channelData.items.length === 0) {
    throw new Error("Channel not found");
  }
  
  const channelId = channelData.items[0].id;

  const res = await fetch(
    `${BASE_URL}/search?part=snippet&channelId=${channelId}&order=viewCount&type=video&maxResults=${maxResults}&key=${YOUTUBE_API_KEY}`,
    { next: { revalidate: 3600 } }
  );
  const data = await res.json();

  if (!data.items) {
    return [];
  }

  // Fetch detailed stats for these videos to get view counts
  const videoIds = data.items.map((item: any) => item.id.videoId).join(",");
  const statsRes = await fetch(
    `${BASE_URL}/videos?part=statistics&id=${videoIds}&key=${YOUTUBE_API_KEY}`,
    { next: { revalidate: 3600 } }
  );
  const statsData = await statsRes.json();
  
  const statsMap = new Map();
  if (statsData.items) {
    statsData.items.forEach((item: any) => {
      statsMap.set(item.id, item.statistics.viewCount);
    });
  }

  return data.items.map((item: any) => ({
    id: item.id.videoId,
    title: item.snippet.title,
    thumbnail: item.snippet.thumbnails.high?.url || item.snippet.thumbnails.medium?.url,
    publishedAt: item.snippet.publishedAt,
    viewCount: statsMap.get(item.id.videoId),
  }));
}

export async function getChannelUploadsPlaylistId(handle: string) {
  const res = await fetch(
    `${BASE_URL}/channels?part=contentDetails&forHandle=${handle}&key=${YOUTUBE_API_KEY}`,
    { next: { revalidate: 86400 } }
  );
  const data = await res.json();

  if (!data.items || data.items.length === 0) {
    throw new Error("Channel not found");
  }

  return data.items[0].contentDetails.relatedPlaylists.uploads;
}

export async function getPlaylistVideos(playlistId: string, maxResults = 10) {
  const res = await fetch(
    `${BASE_URL}/playlistItems?part=snippet&playlistId=${playlistId}&maxResults=${maxResults}&key=${YOUTUBE_API_KEY}`,
    { next: { revalidate: 3600 } }
  );
  const data = await res.json();

  if (!data.items) {
    return [];
  }

  // Fetch view counts for these videos
  const videoIds = data.items.map((item: any) => item.snippet.resourceId.videoId).join(",");
  const statsRes = await fetch(
    `${BASE_URL}/videos?part=statistics&id=${videoIds}&key=${YOUTUBE_API_KEY}`,
    { next: { revalidate: 3600 } }
  );
  const statsData = await statsRes.json();
  
  const statsMap = new Map();
  if (statsData.items) {
    statsData.items.forEach((item: any) => {
      statsMap.set(item.id, item.statistics.viewCount);
    });
  }

  return data.items.map((item: any) => ({
    id: item.snippet.resourceId.videoId,
    title: item.snippet.title,
    thumbnail: item.snippet.thumbnails.high?.url || item.snippet.thumbnails.medium?.url,
    publishedAt: item.snippet.publishedAt,
    viewCount: statsMap.get(item.snippet.resourceId.videoId),
  }));
}
