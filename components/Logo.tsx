"use client";

import { motion } from "framer-motion";

export function Logo() {
  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.5 }}
      className="font-bold text-2xl tracking-tight select-none"
    >
      <span className="text-foreground">Kannai</span>
      <span className="text-primary ml-1">Bonnai</span>
    </motion.div>
  );
}
