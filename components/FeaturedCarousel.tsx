"use client";

import { motion } from "framer-motion";
import { PlayIcon } from "@heroicons/react/24/solid";

const videos = [1, 2, 3, 4, 5];

export function FeaturedCarousel() {
  return (
    <section className="py-20 bg-gray-50 dark:bg-gray-900/50">
      <div className="max-w-6xl mx-auto px-4 mb-8">
        <h2 className="text-3xl font-bold mb-2">Featured Videos</h2>
        <p className="text-gray-600 dark:text-gray-400">
          Hand-picked favorites you shouldn't miss.
        </p>
      </div>

      <div className="overflow-x-auto pb-8 hide-scrollbar">
        <div className="flex gap-6 px-4 max-w-6xl mx-auto">
          {videos.map((i) => (
            <motion.div
              key={i}
              whileHover={{ y: -10 }}
              className="flex-shrink-0 w-80 bg-white dark:bg-gray-800 rounded-xl overflow-hidden shadow-lg border border-gray-100 dark:border-gray-700 group cursor-pointer"
            >
              <div className="relative aspect-video bg-gray-200 dark:bg-gray-700">
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity bg-black/30">
                  <PlayIcon className="w-12 h-12 text-white" />
                </div>
              </div>
              <div className="p-4">
                <h3 className="font-bold text-lg mb-1 line-clamp-2">
                  Amazing Video Title #{i}
                </h3>
                <div className="flex items-center justify-between text-sm text-gray-500 dark:text-gray-400">
                  <span>12K views</span>
                  <span>2 days ago</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
