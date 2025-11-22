"use client";

import { motion } from "framer-motion";
import { useState, useEffect } from "react";

const testimonials = [
  {
    text: "The energy in these videos is absolutely contagious! I can't stop watching.",
    author: "Sarah J.",
    role: "Subscriber since 2023",
  },
  {
    text: "Best tech reviews on YouTube. Honest, funny, and straight to the point.",
    author: "Mike T.",
    role: "Tech Enthusiast",
  },
  {
    text: "My kids love the travel vlogs. We watch them together every Sunday.",
    author: "Emily R.",
    role: "Parent",
  },
];

export function Testimonials() {
  return (
    <section className="py-20 bg-gray-50 dark:bg-gray-900/50">
      <div className="max-w-6xl mx-auto px-4">
        <h2 className="text-3xl font-bold mb-12 text-center">What Fans Say</h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="glass p-8 rounded-2xl relative"
            >
              <div className="absolute -top-4 left-8 text-6xl text-primary opacity-50 font-serif">
                "
              </div>
              <p className="text-lg text-gray-600 dark:text-gray-300 mb-6 relative z-10">
                {item.text}
              </p>
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary to-orange-400 flex items-center justify-center text-black font-bold">
                  {item.author[0]}
                </div>
                <div>
                  <div className="font-bold">{item.author}</div>
                  <div className="text-sm text-gray-500 dark:text-gray-400">
                    {item.role}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
