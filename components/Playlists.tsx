"use client";

import { motion } from "framer-motion";
import { PlayIcon } from "@heroicons/react/24/solid";

const playlists = [
  { title: "Travel Vlogs", count: 45, color: "from-blue-500 to-cyan-400" },
  { title: "Tech Reviews", count: 28, color: "from-purple-500 to-pink-500" },
  { title: "Cooking Specials", count: 12, color: "from-orange-500 to-yellow-400" },
  { title: "Gaming Highlights", count: 67, color: "from-green-500 to-emerald-400" },
];

export function Playlists() {
  return (
    <section className="py-20 bg-gray-50 dark:bg-gray-900/50">
      <div className="max-w-6xl mx-auto px-4">
        <h2 className="text-3xl font-bold mb-12 text-center">
          Browse by Category
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {playlists.map((playlist, index) => (
            <motion.div
              key={playlist.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ scale: 1.05 }}
              className={`relative h-64 rounded-2xl overflow-hidden cursor-pointer group shadow-lg glass`}
            >
              <div
                className={`absolute inset-0 bg-gradient-to-br ${playlist.color} opacity-80 group-hover:opacity-100 transition-opacity`}
              />
              <div className="absolute inset-0 p-6 flex flex-col justify-end text-white">
                <h3 className="text-2xl font-bold mb-1">{playlist.title}</h3>
                <div className="flex items-center gap-2 text-white/80">
                  <PlayIcon className="w-4 h-4" />
                  <span>{playlist.count} Videos</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
