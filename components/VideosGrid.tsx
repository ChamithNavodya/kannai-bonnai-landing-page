"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { PlayIcon } from "@heroicons/react/24/solid";

const categories = ["All", "Vlogs", "Tech", "Shorts", "Gaming"];

const videos = Array.from({ length: 8 }).map((_, i) => ({
  id: i,
  title: `Video Title ${i + 1}`,
  category: categories[Math.floor(Math.random() * (categories.length - 1)) + 1],
  views: `${Math.floor(Math.random() * 100)}K`,
}));

export function VideosGrid() {
  const [activeTab, setActiveTab] = useState("All");

  const filteredVideos =
    activeTab === "All"
      ? videos
      : videos.filter((v) => v.category === activeTab);

  return (
    <section className="py-20 max-w-6xl mx-auto px-4">
      <div className="flex flex-col md:flex-row items-center justify-between mb-12 gap-6">
        <h2 className="text-3xl font-bold">Latest Videos</h2>
        <div className="flex flex-wrap gap-2 justify-center">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveTab(cat)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                activeTab === cat
                  ? "bg-primary text-black"
                  : "bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      <motion.div layout className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <AnimatePresence mode="popLayout">
          {filteredVideos.map((video) => (
            <motion.div
              layout
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              key={video.id}
              className="group cursor-pointer"
            >
              <div className="relative aspect-video bg-gray-200 dark:bg-gray-800 rounded-xl overflow-hidden mb-3">
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity bg-black/30">
                  <PlayIcon className="w-12 h-12 text-white" />
                </div>
                <span className="absolute bottom-2 right-2 bg-black/80 text-white text-xs px-2 py-1 rounded">
                  10:24
                </span>
              </div>
              <h3 className="font-bold line-clamp-2 mb-1 group-hover:text-primary transition-colors">
                {video.title}
              </h3>
              <div className="flex items-center gap-2 text-sm text-gray-500">
                <span>{video.views} views</span>
                <span>•</span>
                <span>{video.category}</span>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>
    </section>
  );
}
