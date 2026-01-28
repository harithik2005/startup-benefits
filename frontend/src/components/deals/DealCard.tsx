"use client";

import { motion } from "framer-motion";
import Link from "next/link";

type Deal = {
  id: string;
  title: string;
  category: string;
  partner: string;
  isLocked: boolean;
};

export default function DealCard({ deal }: { deal: Deal }) {
  return (
    <motion.div
      whileHover={{ y: -6 }}
      transition={{ duration: 0.2 }}
      className="relative rounded-xl border border-gray-800 bg-gray-900 p-6"
    >
      {deal.isLocked && (
        <div className="absolute inset-0 rounded-xl bg-black/70 backdrop-blur flex items-center justify-center text-sm font-medium">
          Verification Required
        </div>
      )}

      <div className={deal.isLocked ? "opacity-40" : ""}>
        <span className="text-xs uppercase tracking-wide text-gray-400">
          {deal.category}
        </span>

        <h3 className="mt-2 text-xl font-semibold">{deal.title}</h3>

        <p className="mt-1 text-sm text-gray-400">Partner: {deal.partner}</p>

        <Link
          href={`/deals/${deal.id}`}
          className="inline-block mt-6 text-sm font-medium text-white underline-offset-4 hover:underline"
        >
          View details
        </Link>
      </div>
    </motion.div>
  );
}
