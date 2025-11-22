"use client";

import { motion } from "framer-motion";
import { useQuery } from "@tanstack/react-query";

// Mock fetch function
const fetchAnalytics = async () => {
  // Simulate API delay
  await new Promise((resolve) => setTimeout(resolve, 1000));
  return {
    subscribers: 120000,
    views24h: 15000,
    watchTimeHours24h: 310,
    avgViewDuration: "4:12",
    viewsPerHour: [120, 240, 180, 360, 410, 290, 320, 450, 380, 200, 150, 100],
  };
};

export function AnalyticsPanel() {
  const { data, isLoading } = useQuery({
    queryKey: ["analytics"],
    queryFn: fetchAnalytics,
  });

  if (isLoading) {
    return (
      <div className="py-20 max-w-6xl mx-auto px-4 text-center">
        <div className="animate-pulse text-gray-500">Loading Analytics...</div>
      </div>
    );
  }

  if (!data) return null;

  const maxView = Math.max(...data.viewsPerHour);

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

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
            <div>
              <div className="text-gray-400 text-sm mb-1">Subscribers</div>
              <div className="text-3xl font-bold">{data.subscribers.toLocaleString()}</div>
            </div>
            <div>
              <div className="text-gray-400 text-sm mb-1">Views (24h)</div>
              <div className="text-3xl font-bold">{data.views24h.toLocaleString()}</div>
            </div>
            <div>
              <div className="text-gray-400 text-sm mb-1">Watch Time (24h)</div>
              <div className="text-3xl font-bold">{data.watchTimeHours24h}h</div>
            </div>
            <div>
              <div className="text-gray-400 text-sm mb-1">Avg Duration</div>
              <div className="text-3xl font-bold">{data.avgViewDuration}</div>
            </div>
          </div>

          {/* Simple Bar Chart */}
          <div className="h-40 flex items-end gap-2 md:gap-4">
            {data.viewsPerHour.map((views, i) => (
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
          <div className="text-center text-gray-500 text-xs mt-4">Views per hour (Last 12h)</div>
        </div>
      </div>
    </section>
  );
}
