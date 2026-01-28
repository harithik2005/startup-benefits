"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { apiRequest } from "../../lib/api";
import { logout } from "../../lib/auth";
import { motion } from "framer-motion";

type Claim = {
  _id: string;
  status: "pending" | "approved";
  deal: {
    title: string;
    partnerName: string;
    category: string;
  };
};

export default function DashboardPage() {
  const router = useRouter();

  const [claims, setClaims] = useState<Claim[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [userEmail, setUserEmail] = useState("");

  useEffect(() => {
    // Extract user email from JWT
    const token = localStorage.getItem("token");
    if (token) {
      try {
        const payload = JSON.parse(atob(token.split(".")[1]));
        setUserEmail(payload.email || "User");
      } catch {
        setUserEmail("User");
      }
    }

    async function fetchClaims() {
      try {
        const data = await apiRequest("/claims/my");
        setClaims(data);
      } catch (err: any) {
        setError(err.message || "Failed to load dashboard");
      } finally {
        setLoading(false);
      }
    }

    fetchClaims();
  }, []);

  return (
    <main className="max-w-7xl mx-auto px-6 py-16">
      {/* Header */}
      <div className="flex justify-between items-center mb-10">
        <div>
          <h1 className="text-3xl font-bold">Your Dashboard</h1>
          <p className="text-sm text-gray-400 mt-1">Logged in as {userEmail}</p>
        </div>

        <button
          onClick={() => {
            logout();
            router.push("/login");
          }}
          className="text-sm text-gray-400 hover:text-white transition"
        >
          Logout
        </button>
      </div>

      {/* Loading Skeleton */}
      {loading && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[1, 2, 3].map((i) => (
            <div
              key={i}
              className="h-40 rounded-xl bg-gray-800 animate-pulse"
            />
          ))}
        </div>
      )}

      {/* Error */}
      {error && <p className="text-red-400">{error}</p>}

      {/* Empty State */}
      {!loading && claims.length === 0 && (
        <p className="text-gray-400">You haven’t claimed any deals yet.</p>
      )}

      {/* Claims */}
      {!loading && claims.length > 0 && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {claims.map((claim) => (
            <motion.div
              key={claim._id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              className="bg-gray-900 border border-gray-800 rounded-xl p-6"
            >
              <span className="text-xs uppercase tracking-wide text-gray-400">
                {claim.deal.category}
              </span>

              <h3 className="mt-2 text-xl font-semibold">{claim.deal.title}</h3>

              <p className="text-sm text-gray-400">
                Partner: {claim.deal.partnerName}
              </p>

              <div className="mt-4">
                <span
                  className={`inline-block px-3 py-1 rounded-full text-xs font-medium ${
                    claim.status === "approved"
                      ? "bg-green-600/20 text-green-400"
                      : "bg-yellow-600/20 text-yellow-400"
                  }`}
                >
                  {claim.status.toUpperCase()}
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      )}
    </main>
  );
}
