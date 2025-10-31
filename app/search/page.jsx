"use client";

import { Search, ArrowLeft } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";

export default function SearchPage() {
  const router = useRouter();
  const [query, setQuery] = useState("");

  return (
    <div className="min-h-screen bg-white p-4 pt-6">
      
      
      <div className="flex items-center gap-3 mb-4">
        <button onClick={() => router.back()}>
          <ArrowLeft size={24} className="text-gray-700" />
        </button>
        <div className="flex items-center flex-1 bg-gray-100 rounded-full px-4 py-2">
          <Search size={20} className="text-gray-500" />
          <input
            type="text"
            placeholder="Search products..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="bg-transparent outline-none ml-2 text-sm w-full"
          />
        </div>
      </div>

      
      {query.length === 0 ? (
        <div className="text-center mt-20">
          <Search size={50} className="mx-auto text-gray-400" />
          <p className="text-gray-500 mt-3 text-sm">
            Search for trends, gadgets, and accessories ✨
          </p>
        </div>
      ) : (
        <div className="mt-4">
          <p className="text-gray-600 text-sm mb-2">Search results for:</p>
          <p className="font-semibold text-lg mb-4">{query}</p>

          {/*  Fake results UI for now — replace with real API data later */}
          <div className="space-y-3">
            <p className="p-3 bg-gray-100 rounded-lg text-sm">No results yet — connect API</p>
          </div>
        </div>
      )}
    </div>
  );
}
