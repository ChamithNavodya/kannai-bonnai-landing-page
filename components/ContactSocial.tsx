"use client";

import { motion } from "framer-motion";

export function ContactSocial() {
  return (
    <section className="py-20 bg-gray-50 dark:bg-gray-900/50">
      <div className="max-w-6xl mx-auto px-4 grid grid-cols-1 md:grid-cols-2 gap-12">
        <div>
          <h2 className="text-3xl font-bold mb-6">Get in Touch</h2>
          <p className="text-gray-600 dark:text-gray-400 mb-8">
            Have a business inquiry or just want to say hi? Fill out the form or
            reach out on social media.
          </p>
          
          <div className="space-y-4">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-red-600 rounded-full flex items-center justify-center text-white font-bold">YT</div>
              <div>
                <div className="font-bold">YouTube</div>
                <div className="text-sm text-gray-500">@KannaiBonnai</div>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-pink-600 rounded-full flex items-center justify-center text-white font-bold">IG</div>
              <div>
                <div className="font-bold">Instagram</div>
                <div className="text-sm text-gray-500">@kannaibonnai_official</div>
              </div>
            </div>
          </div>
        </div>

        <form className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <input
              type="text"
              placeholder="Name"
              className="px-4 py-3 rounded-lg bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 focus:outline-none focus:ring-2 focus:ring-primary"
            />
            <input
              type="email"
              placeholder="Email"
              className="px-4 py-3 rounded-lg bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 focus:outline-none focus:ring-2 focus:ring-primary"
            />
          </div>
          <textarea
            rows={4}
            placeholder="Message"
            className="w-full px-4 py-3 rounded-lg bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 focus:outline-none focus:ring-2 focus:ring-primary"
          />
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="w-full bg-gray-900 dark:bg-white text-white dark:text-black font-bold py-3 rounded-lg"
          >
            Send Message
          </motion.button>
        </form>
      </div>
    </section>
  );
}
