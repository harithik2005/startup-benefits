"use client";

import Link from "next/link";
import { motion } from "framer-motion";

export default function Navbar() {
  return (
    <motion.nav
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.4, ease: "easeOut" }}
      className="fixed top-0 left-0 w-full z-50 bg-black/70 backdrop-blur border-b border-gray-800"
    >
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between text-white">
        <Link href="/" className="font-bold text-lg">
          StartupBenefits
        </Link>

        <div className="flex items-center gap-6 text-sm">
          <Link href="/deals" className="hover:text-gray-300 transition">
            Deals
          </Link>
          <Link href="/login" className="hover:text-gray-300 transition">
            Login
          </Link>
          <Link
            href="/register"
            className="px-4 py-2 rounded-md bg-white text-black font-medium hover:bg-gray-200 transition"
          >
            Get Started
          </Link>
        </div>
      </div>
    </motion.nav>
  );
}
