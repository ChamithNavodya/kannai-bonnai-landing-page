"use client";

import { motion } from "framer-motion";
import { useQuery } from "@tanstack/react-query";
import { ChannelStats } from "@/lib/youtube";

export function About() {
  const { data: stats, isLoading } = useQuery<ChannelStats>({
    queryKey: ["channelStats"],
    queryFn: async () => {
      const res = await fetch("/api/stats");
      if (!res.ok) {
        throw new Error("Failed to fetch stats");
      }
      return res.json();
    },
  });

  const formatNumber = (num: string) => {
    const n = parseInt(num);
    if (n >= 1000000) {
      return (n / 1000000).toFixed(1) + "M+";
    } else if (n >= 1000) {
      return (n / 1000).toFixed(0) + "K+";
    }
    return n.toString();
  };

  return (
    <section className="py-20 max-w-6xl mx-auto px-4">
      <div className="max-w-4xl mx-auto text-center">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-3xl md:text-4xl font-bold mb-6"
        >
          About <span className="text-primary">Kannai Bonnai</span>
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="text-lg text-gray-600 dark:text-gray-300 mb-12 leading-relaxed"
        >
          Welcome to the official home of Kannai Bonnai! We create energetic,
          entertaining, and educational content designed to brighten your day.
          From travel vlogs to tech reviews, we cover it all with a unique
          twist. Join our community and be part of the journey.
        </motion.p>

        {isLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[1, 2, 3].map((i) => (
              <div key={i} className="p-6 rounded-2xl glass animate-pulse">
                <div className="h-10 bg-gray-300 dark:bg-gray-700 rounded mb-2"></div>
                <div className="h-6 bg-gray-200 dark:bg-gray-600 rounded"></div>
              </div>
            ))}
          </div>
        ) : stats ? (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 }}
              className="p-6 rounded-2xl glass"
            >
              <div className="text-4xl font-black text-primary mb-2">
                {formatNumber(stats.subscriberCount)}
              </div>
              <div className="text-gray-500 font-medium">Subscribers</div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5 }}
              className="p-6 rounded-2xl glass"
            >
              <div className="text-4xl font-black text-primary mb-2">
                {formatNumber(stats.viewCount)}
              </div>
              <div className="text-gray-500 font-medium">Total Views</div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.6 }}
              className="p-6 rounded-2xl glass"
            >
              <div className="text-4xl font-black text-primary mb-2">
                {formatNumber(stats.videoCount)}
              </div>
              <div className="text-gray-500 font-medium">Videos</div>
            </motion.div>
          </div>
        ) : null}
      </div>
    </section>
  );
}
