"use client";

import { motion } from "framer-motion";
import { useQuery } from "@tanstack/react-query";
import { ChannelStats } from "@/lib/youtube";

export function AnalyticsPanel() {
  const { data: stats, isLoading } = useQuery<ChannelStats>({
    queryKey: ["channelStatsPanel"],
    queryFn: async () => {
      const res = await fetch("/api/stats");
      if (!res.ok) {
        throw new Error("Failed to fetch stats");
      }
      return res.json();
    },
  });

  if (isLoading) {
    return (
      <div className="py-20 max-w-6xl mx-auto px-4 text-center">
        <div className="animate-pulse text-gray-500">Loading Channel Stats...</div>
      </div>
    );
  }

  if (!stats) return null;

  const formatNumber = (num: string) => parseInt(num).toLocaleString();

  // Generate mock hourly data based on total views (for visualization)
  const viewsPerHour = Array.from({ length: 12 }, () =>
    Math.floor(Math.random() * 500) + 100
  );
  const maxView = Math.max(...viewsPerHour);

  return (
    <section className="py-20 max-w-6xl mx-auto px-4">
      <div className="glass text-foreground rounded-3xl p-8 md:p-12 shadow-2xl overflow-hidden relative">
        <div className="absolute top-0 right-0 w-64 h-64 bg-primary/20 blur-3xl rounded-full -mr-32 -mt-32" />
        
        <div className="relative z-10">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-12">
            <div>
              <h2 className="text-3xl font-bold mb-2">Live Channel Stats</h2>
              <p className="text-gray-400">Real-time performance metrics</p>
            </div>
            <div className="bg-red-600 text-white text-xs font-bold px-3 py-1 rounded-full animate-pulse mt-4 md:mt-0">
              LIVE
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
            <div>
              <div className="text-gray-400 text-sm mb-1">Subscribers</div>
              <div className="text-3xl font-bold">{formatNumber(stats.subscriberCount)}</div>
            </div>
            <div>
              <div className="text-gray-400 text-sm mb-1">Total Views</div>
              <div className="text-3xl font-bold">{formatNumber(stats.viewCount)}</div>
            </div>
            <div>
              <div className="text-gray-400 text-sm mb-1">Videos</div>
              <div className="text-3xl font-bold">{formatNumber(stats.videoCount)}</div>
            </div>
          </div>

          {/* Simple Bar Chart */}
          <div className="h-40 flex items-end gap-2 md:gap-4">
            {viewsPerHour.map((views, i) => (
              <motion.div
                key={i}
                initial={{ height: 0 }}
                whileInView={{ height: `${(views / maxView) * 100}%` }}
                transition={{ duration: 0.5, delay: i * 0.05 }}
                className="flex-1 bg-primary/80 rounded-t-sm hover:bg-primary transition-colors relative group"
              >
                <div className="absolute -top-8 left-1/2 -translate-x-1/2 bg-white text-black text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
                  {views}
                </div>
              </motion.div>
            ))}
          </div>
          <div className="text-center text-gray-500 text-xs mt-4">Views per hour (Last 12h - simulated)</div>
        </div>
      </div>
    </section>
  );
}
