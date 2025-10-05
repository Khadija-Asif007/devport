"use client";
import { motion } from "framer-motion";

export default function Contact() {
  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1 }}>
      <h2 className="text-3xl font-semibold mb-4">Contact Me</h2>
      <form className="max-w-md mx-auto space-y-4">
        <input type="text" placeholder="Your Name" className="w-full p-2 rounded bg-[#222] border border-gray-700" />
        <input type="email" placeholder="Your Email" className="w-full p-2 rounded bg-[#222] border border-gray-700" />
        <textarea placeholder="Your Message" className="w-full p-2 rounded bg-[#222] border border-gray-700 h-28" />
        <button type="submit" className="w-full bg-blue-500 py-2 rounded font-semibold hover:bg-blue-600">
          Send Message
        </button>
      </form>
    </motion.div>
  );
}
