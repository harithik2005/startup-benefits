"use client";

import { motion } from "framer-motion";
import Link from "next/link";

export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-black via-gray-900 to-black text-white flex items-center justify-center px-6">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
      >
        <h1 className="text-5xl md:text-6xl font-bold leading-tight">
          Exclusive SaaS Deals <br /> for Early-Stage Startups
        </h1>

        <p className="mt-6 text-lg text-gray-300">
          Save thousands on cloud, productivity, and marketing tools. Built for
          founders, indie hackers, and small teams.
        </p>

        <div className="mt-10 flex justify-center gap-4">
          <Link
            href="/deals"
            className="px-6 py-3 rounded-lg bg-white text-black font-semibold hover:bg-gray-200 transition"
          >
            Explore Deals
          </Link>

          <Link
            href="/register"
            className="px-6 py-3 rounded-lg border border-gray-600 hover:border-white transition"
          >
            Get Started
          </Link>
        </div>
      </motion.div>
    </main>
  );
}
