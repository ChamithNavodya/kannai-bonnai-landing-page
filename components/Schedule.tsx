"use client";

import { motion } from "framer-motion";
import { CalendarIcon, ClockIcon } from "@heroicons/react/24/outline";

const schedule = [
  { day: "Monday", time: "6:00 PM", type: "Vlog", active: true },
  { day: "Tuesday", time: "-", type: "-", active: false },
  { day: "Wednesday", time: "6:00 PM", type: "Tech Review", active: true },
  { day: "Thursday", time: "-", type: "-", active: false },
  { day: "Friday", time: "7:00 PM", type: "Live Stream", active: true },
  { day: "Weekend", time: "Random", type: "Shorts", active: true },
];

export function Schedule() {
  return (
    <section className="py-20 bg-gray-50 dark:bg-gray-900/50">
      <div className="max-w-6xl mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold mb-4">Upload Schedule</h2>
          <p className="text-gray-600 dark:text-gray-400">
            Never miss a new video. Here's when we post.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
          {schedule.map((item, index) => (
            <motion.div
              key={item.day}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className={`p-6 rounded-xl border ${
                item.active
                  ? "bg-white dark:bg-gray-800 border-primary/30 shadow-lg shadow-primary/5"
                  : "bg-gray-100 dark:bg-gray-900 border-transparent opacity-50"
              }`}
            >
              <h3 className="font-bold text-lg mb-4">{item.day}</h3>
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-300">
                  <ClockIcon className="w-4 h-4" />
                  <span>{item.time}</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-300">
                  <CalendarIcon className="w-4 h-4" />
                  <span>{item.type}</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
