"use client";

import { useQuery } from "@tanstack/react-query";
import { motion } from "framer-motion";
import { PlayIcon, ChevronLeftIcon, ChevronRightIcon } from "@heroicons/react/24/solid";
import { useRef } from "react";
import { YouTubeVideo } from "@/lib/youtube";

export function FeaturedCarousel() {
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  const { data: videos, isLoading, error } = useQuery<YouTubeVideo[]>({
    queryKey: ["popularVideos"],
    queryFn: async () => {
      const res = await fetch("/api/videos/popular");
      if (!res.ok) {
        throw new Error("Failed to fetch videos");
      }
      return res.json();
    },
  });

  const scroll = (direction: "left" | "right") => {
    if (scrollContainerRef.current) {
      const scrollAmount = 340; // Card width + gap
      scrollContainerRef.current.scrollBy({
        left: direction === "left" ? -scrollAmount : scrollAmount,
        behavior: "smooth",
      });
    }
  };

  if (isLoading) {
    return (
      <section className="py-20 bg-gray-50 dark:bg-gray-900/50">
        <div className="max-w-6xl mx-auto px-4 text-center">
          <div className="animate-pulse text-gray-500">Loading Most Popular Videos...</div>
        </div>
      </section>
    );
  }

  if (error || !videos) {
    return null;
  }

  return (
    <section className="py-20 bg-gray-50 dark:bg-gray-900/50">
      <div className="max-w-6xl mx-auto px-4 mb-8 flex items-end justify-between">
        <div>
          <h2 className="text-3xl font-bold mb-2">Most Popular Videos</h2>
          <p className="text-gray-600 dark:text-gray-400">
            Our most viewed content you shouldn't miss.
          </p>
        </div>
        <div className="flex gap-2">
          <button
            onClick={() => scroll("left")}
            className="p-2 rounded-full bg-gray-200 dark:bg-gray-800 hover:bg-primary hover:text-black transition-colors"
            aria-label="Scroll Left"
          >
            <ChevronLeftIcon className="w-6 h-6" />
          </button>
          <button
            onClick={() => scroll("right")}
            className="p-2 rounded-full bg-gray-200 dark:bg-gray-800 hover:bg-primary hover:text-black transition-colors"
            aria-label="Scroll Right"
          >
            <ChevronRightIcon className="w-6 h-6" />
          </button>
        </div>
      </div>

      <div
        ref={scrollContainerRef}
        className="max-w-6xl mx-auto px-4 overflow-x-auto pb-8 hide-scrollbar scroll-smooth"
      >
        <div className="flex gap-6">
          {videos.map((video) => (
            <motion.a
              key={video.id}
              href={`https://www.youtube.com/watch?v=${video.id}`}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ y: -10 }}
              className="glass flex-shrink-0 w-80 rounded-xl overflow-hidden group cursor-pointer block"
            >
              <div className="relative aspect-video bg-gray-200 dark:bg-gray-700">
                <img 
                  src={video.thumbnail} 
                  alt={video.title} 
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity bg-black/30">
                  <PlayIcon className="w-12 h-12 text-white" />
                </div>
              </div>
              <div className="p-4">
                <h3 className="font-bold text-lg mb-1 line-clamp-2" title={video.title}>
                  {video.title}
                </h3>
                <div className="flex items-center justify-between text-sm text-gray-500 dark:text-gray-400">
                  <span>{video.viewCount ? parseInt(video.viewCount).toLocaleString() : "0"} views</span>
                  <span>{new Date(video.publishedAt).toLocaleDateString()}</span>
                </div>
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}
