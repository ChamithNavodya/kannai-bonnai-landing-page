"use client";

import { motion } from "framer-motion";

export function Newsletter() {
  return (
    <section className="py-20 max-w-6xl mx-auto px-4">
      <div className="max-w-4xl mx-auto bg-gray-50 dark:bg-gray-900 rounded-3xl p-8 md:p-16 text-center border border-gray-100 dark:border-gray-800">
        <h2 className="text-3xl font-bold mb-4">Join the Inner Circle</h2>
        <p className="text-gray-600 dark:text-gray-400 mb-8 max-w-lg mx-auto">
          Get exclusive behind-the-scenes content, early access to merchandise,
          and special updates delivered to your inbox.
        </p>

        <form className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
          <input
            type="email"
            placeholder="Your email address"
            className="flex-1 px-6 py-4 rounded-full bg-white dark:bg-black border border-gray-200 dark:border-gray-700 focus:outline-none focus:ring-2 focus:ring-primary"
          />
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="bg-primary text-black font-bold px-8 py-4 rounded-full"
          >
            Subscribe
          </motion.button>
        </form>
      </div>
    </section>
  );
}
