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
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="py-20 bg-primary text-black overflow-hidden">
      <div className="max-w-6xl mx-auto px-4 text-center">
        <h2 className="text-3xl font-bold mb-12">What Fans Say</h2>

        <div className="relative max-w-3xl mx-auto h-48">
          {testimonials.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: 100 }}
              animate={{
                opacity: index === current ? 1 : 0,
                x: index === current ? 0 : -100,
                pointerEvents: index === current ? "auto" : "none",
              }}
              transition={{ duration: 0.5 }}
              className="absolute inset-0 flex flex-col items-center justify-center"
            >
              <p className="text-2xl md:text-3xl font-medium mb-6">
                "{item.text}"
              </p>
              <div>
                <div className="font-bold text-lg">{item.author}</div>
                <div className="text-black/60 text-sm">{item.role}</div>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="flex justify-center gap-2 mt-8">
          {testimonials.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrent(index)}
              className={`w-3 h-3 rounded-full transition-colors ${
                index === current ? "bg-black" : "bg-black/20"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
