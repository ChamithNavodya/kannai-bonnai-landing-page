"use client";

import { useQuery } from "@tanstack/react-query";
import { motion } from "framer-motion";
import { PlayIcon } from "@heroicons/react/24/solid";
import { YouTubeVideo } from "@/lib/youtube";

export function VideosGrid() {
  const { data: videos, isLoading } = useQuery<YouTubeVideo[]>({
    queryKey: ["latestVideos"],
    queryFn: async () => {
      const res = await fetch("/api/videos");
      if (!res.ok) {
        throw new Error("Failed to fetch videos");
      }
      return res.json();
    },
  });

  if (isLoading) {
    return (
      <section className="py-20 max-w-6xl mx-auto px-4">
        <div className="text-center animate-pulse text-gray-500">
          Loading Latest Videos...
        </div>
      </section>
    );
  }

  if (!videos) return null;

  return (
    <section className="py-20 max-w-6xl mx-auto px-4">
      <div className="flex flex-col md:flex-row items-center justify-between mb-12 gap-6">
        <h2 className="text-3xl font-bold">Latest Videos</h2>
      </div>

      <motion.div layout className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {videos.map((video, index) => (
          <motion.a
            layout
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: index * 0.05 }}
            key={video.id}
            href={`https://www.youtube.com/watch?v=${video.id}`}
            target="_blank"
            rel="noopener noreferrer"
            className="group cursor-pointer block"
          >
            <div className="relative aspect-video glass rounded-xl overflow-hidden mb-3">
              <img 
                src={video.thumbnail} 
                alt={video.title} 
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity bg-black/30">
                <PlayIcon className="w-12 h-12 text-white" />
              </div>
            </div>
            <h3 className="font-bold line-clamp-2 mb-1 group-hover:text-primary transition-colors">
              {video.title}
            </h3>
            <div className="flex items-center gap-2 text-sm text-gray-500 dark:text-gray-400">
              <span>{video.viewCount ? parseInt(video.viewCount).toLocaleString() : "0"} views</span>
              <span>•</span>
              <span>{new Date(video.publishedAt).toLocaleDateString()}</span>
            </div>
          </motion.a>
        ))}
      </motion.div>
    </section>
  );
}
