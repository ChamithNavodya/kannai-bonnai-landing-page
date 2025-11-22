"use client";

import { motion } from "framer-motion";
import { PlayIcon } from "@heroicons/react/24/solid";

export function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-16">
      {/* Background Elements */}
      <div className="absolute inset-0 bg-gradient-to-br from-background via-gray-100 to-gray-200 dark:from-background dark:via-gray-900 dark:to-black z-0" />
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/20 rounded-full blur-3xl animate-pulse" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-500/20 rounded-full blur-3xl animate-pulse delay-1000" />

      <div className="max-w-6xl mx-auto px-4 z-10 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        {/* Left Content */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center lg:text-left"
        >
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.8 }}
            className="text-5xl md:text-7xl font-black tracking-tighter mb-6"
          >
            <span className="text-foreground">Kannai</span>
            <br />
            <span className="text-primary drop-shadow-lg">Bonnai</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.8 }}
            className="text-xl text-gray-600 dark:text-gray-300 mb-8 max-w-lg mx-auto lg:mx-0"
          >
            Energetic, colorful, and creative content that brings a smile to your face. Join the adventure!
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.8 }}
            className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start"
          >
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-primary text-black font-bold text-lg px-8 py-4 rounded-full shadow-lg hover:shadow-primary/50 transition-shadow flex items-center justify-center gap-2"
            >
              <PlayIcon className="w-6 h-6" />
              Subscribe Now
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-gray-200 dark:bg-gray-800 text-foreground font-bold text-lg px-8 py-4 rounded-full hover:bg-gray-300 dark:hover:bg-gray-700 transition-colors"
            >
              Watch Latest
            </motion.button>
          </motion.div>
        </motion.div>

        {/* Right Content (Placeholder) */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.4, duration: 0.8 }}
          className="relative aspect-video rounded-2xl overflow-hidden shadow-2xl border-4 border-gray-200 dark:border-gray-800 bg-gray-900"
        >
          <div className="absolute inset-0 flex items-center justify-center">
            <PlayIcon className="w-20 h-20 text-white/50" />
          </div>
          <div className="absolute bottom-4 left-4 right-4">
            <div className="h-4 bg-gray-700 rounded w-3/4 mb-2" />
            <div className="h-3 bg-gray-700 rounded w-1/2" />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
