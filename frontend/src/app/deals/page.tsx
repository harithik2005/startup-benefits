"use client";

import { useMemo, useState } from "react";
import DealCard from "../../components/deals/DealCard";

type Deal = {
  id: string;
  title: string;
  category: string;
  partner: string;
  isLocked: boolean;
};

const mockDeals: Deal[] = [
  {
    id: "1",
    title: "AWS Activate Credits",
    category: "Cloud",
    partner: "Amazon Web Services",
    isLocked: true,
  },
  {
    id: "2",
    title: "Notion Pro",
    category: "Productivity",
    partner: "Notion",
    isLocked: false,
  },
  {
    id: "3",
    title: "Google Analytics 360",
    category: "Analytics",
    partner: "Google",
    isLocked: true,
  },
];

export default function DealsPage() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [access, setAccess] = useState<"all" | "locked" | "unlocked">("all");

  const categories = useMemo(() => {
    const unique = Array.from(new Set(mockDeals.map((d) => d.category)));
    return ["All", ...unique];
  }, []);

  const filteredDeals = useMemo(() => {
    return mockDeals.filter((deal) => {
      const matchesSearch = deal.title
        .toLowerCase()
        .includes(search.toLowerCase());

      const matchesCategory = category === "All" || deal.category === category;

      const matchesAccess =
        access === "all" ||
        (access === "locked" && deal.isLocked) ||
        (access === "unlocked" && !deal.isLocked);

      return matchesSearch && matchesCategory && matchesAccess;
    });
  }, [search, category, access]);

  return (
    <main className="max-w-7xl mx-auto px-6 py-16">
      <h1 className="text-4xl font-bold mb-4">Available Deals</h1>
      <p className="text-gray-400 mb-8">
        Browse exclusive benefits available for startup teams.
      </p>

      {/* Filters */}
      <div className="mb-8 grid grid-cols-1 md:grid-cols-3 gap-4">
        <input
          type="text"
          placeholder="Search deals..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="rounded-lg bg-gray-800 border border-gray-700 px-4 py-2 text-white focus:outline-none focus:border-white"
        />

        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          className="rounded-lg bg-gray-800 border border-gray-700 px-4 py-2 text-white focus:outline-none focus:border-white"
        >
          {categories.map((cat) => (
            <option key={cat} value={cat}>
              {cat}
            </option>
          ))}
        </select>

        <select
          value={access}
          onChange={(e) =>
            setAccess(e.target.value as "all" | "locked" | "unlocked")
          }
          className="rounded-lg bg-gray-800 border border-gray-700 px-4 py-2 text-white focus:outline-none focus:border-white"
        >
          <option value="all">All Deals</option>
          <option value="locked">Locked Only</option>
          <option value="unlocked">Unlocked Only</option>
        </select>
      </div>

      {/* Results */}
      {filteredDeals.length === 0 ? (
        <p className="text-gray-400">No deals match your criteria.</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredDeals.map((deal) => (
            <DealCard key={deal.id} deal={deal} />
          ))}
        </div>
      )}
    </main>
  );
}
