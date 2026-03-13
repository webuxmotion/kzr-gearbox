"use client";

import { useState, useMemo } from "react";
import { Part } from "@/types/part";
import { PartCard } from "./PartCard";
import { SearchBar } from "./SearchBar";

interface PartsListProps {
  parts: Part[];
}

export function PartsList({ parts }: PartsListProps) {
  const [search, setSearch] = useState("");

  const filteredParts = useMemo(() => {
    if (!search.trim()) return parts;
    const query = search.toLowerCase();
    return parts.filter(
      (part) =>
        part.name.toLowerCase().includes(query) ||
        part.filename.toLowerCase().includes(query) ||
        part.description.toLowerCase().includes(query) ||
        part.category?.toLowerCase().includes(query)
    );
  }, [parts, search]);

  const categories = useMemo(() => {
    const cats = new Set(parts.map((p) => p.category).filter(Boolean));
    return Array.from(cats) as string[];
  }, [parts]);

  return (
    <div>
      <div className="mb-6">
        <SearchBar value={search} onChange={setSearch} />
      </div>

      {categories.length > 0 && (
        <div className="mb-4 flex flex-wrap gap-2">
          <button
            onClick={() => setSearch("")}
            className={`px-3 py-1 rounded-full text-sm ${
              !search ? "bg-blue-600 text-white" : "bg-gray-200 text-gray-700 hover:bg-gray-300"
            }`}
          >
            All
          </button>
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSearch(cat)}
              className={`px-3 py-1 rounded-full text-sm ${
                search === cat ? "bg-blue-600 text-white" : "bg-gray-200 text-gray-700 hover:bg-gray-300"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      )}

      <p className="text-sm text-gray-500 mb-4">
        Showing {filteredParts.length} of {parts.length} parts
      </p>

      {filteredParts.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredParts.map((part) => (
            <PartCard key={part.id} part={part} />
          ))}
        </div>
      ) : (
        <div className="text-center py-12 text-gray-500">
          No parts found matching &quot;{search}&quot;
        </div>
      )}
    </div>
  );
}
