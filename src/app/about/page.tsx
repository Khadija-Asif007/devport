"use client";
import { motion } from "framer-motion";

export default function About() {
  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1 }}>
      <h2 className="text-3xl font-semibold mb-4">About Me</h2>
      <p className="text-gray-400 leading-relaxed">
        I’m a developer who enjoys building interactive and visually appealing websites.
        I specialize in React, Next.js, and TailwindCSS.
      </p>
    </motion.div>
  );
}
