"use client";

import { motion } from "framer-motion";

export default function DealDetailsPage() {
  // Mock deal (later replaced by backend)
  const deal = {
    title: "AWS Activate Credits",
    partner: "Amazon Web Services",
    category: "Cloud",
    description:
      "Get cloud credits and technical support to build and scale your startup on AWS.",
    eligibility: "Registered startup with a valid business email",
    isLocked: true,
  };

  return (
    <main className="max-w-3xl mx-auto px-6 py-20">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="bg-gray-900 border border-gray-800 rounded-xl p-8"
      >
        <span className="text-sm uppercase tracking-wide text-gray-400">
          {deal.category}
        </span>

        <h1 className="mt-2 text-3xl font-bold">{deal.title}</h1>
        <p className="mt-1 text-gray-400">Partner: {deal.partner}</p>

        <p className="mt-6 text-gray-300">{deal.description}</p>

        <div className="mt-6">
          <h3 className="font-semibold mb-1">Eligibility</h3>
          <p className="text-gray-400 text-sm">{deal.eligibility}</p>
        </div>

        <div className="mt-8">
          {deal.isLocked ? (
            <button
              disabled
              className="w-full py-3 rounded-lg bg-gray-700 text-gray-400 cursor-not-allowed"
            >
              Verification Required to Claim
            </button>
          ) : (
            <button className="w-full py-3 rounded-lg bg-white text-black font-semibold hover:bg-gray-200 transition">
              Claim Deal
            </button>
          )}
        </div>
      </motion.div>
    </main>
  );
}
