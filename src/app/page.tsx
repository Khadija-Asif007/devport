"use client";
import Image from "next/image";
import { motion } from "framer-motion";

export default function Home() {
  return (
    <div className="text-center">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
      >
        <Image
          src="/home.jpg"
          alt="Profile"
          width={150}
          height={150}
          className="rounded-full mx-auto mb-4 border-4 border-blue-400"
        />
        <h1 className="text-4xl font-bold mb-2">Hi, I’m Khadija Asif 👋</h1>
        <p className="text-gray-400 max-w-xl mx-auto">
          A passionate web developer who loves crafting clean, modern, and creative web experiences.
        </p>
      </motion.div>
    </div>
  );
}
