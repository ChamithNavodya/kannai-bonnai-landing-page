"use client";

import { motion } from "framer-motion";

const stats = [
  { label: "Subscribers", value: "120K+" },
  { label: "Total Views", value: "15M+" },
  { label: "Videos", value: "300+" },
];

export function About() {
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

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 + 0.4 }}
              className="p-6 rounded-2xl bg-gray-50 dark:bg-gray-900 border border-gray-100 dark:border-gray-800"
            >
              <div className="text-4xl font-black text-primary mb-2">
                {stat.value}
              </div>
              <div className="text-gray-500 font-medium">{stat.label}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
