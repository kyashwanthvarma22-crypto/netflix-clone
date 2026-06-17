import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useApp } from "../context/AppContext";
import { getContent } from "../api";
import MovieCard from "../components/MovieCard";

export default function SearchResults() {
  const { searchQuery, setSearchQuery } = useApp();
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    if (!searchQuery.trim()) return;
    setLoading(true);
    getContent({ search: searchQuery })
      .then(setResults)
      .catch(console.error)
      .finally(() => setLoading(false));
  }, [searchQuery]);

  return (
    <div className="min-h-screen bg-netflix-dark pt-20 pb-16 px-4 md:px-12">
      {/* Search input */}
      <div className="mb-8">
        <input
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Search titles, genres..."
          className="bg-gray-800 text-white px-4 py-3 rounded-lg w-full max-w-md text-lg border border-gray-600"
          autoFocus
        />
      </div>

      <h2 className="text-white text-lg mb-4">
        {searchQuery
          ? `Results for "${searchQuery}"`
          : "Start typing to search"}
      </h2>

      {loading ? (
        <div className="text-white text-center py-16">Searching...</div>
      ) : results.length === 0 && searchQuery ? (
        <div className="text-center py-16">
          <div className="text-5xl mb-4">🔍</div>
          <p className="text-gray-400">No results for "{searchQuery}"</p>
          <p className="text-gray-500 text-sm mt-2">Try a different title or genre</p>
        </div>
      ) : (
        <div className="flex flex-wrap gap-4">
          {results.map((item) => (
            <MovieCard key={item.id} content={item} />
          ))}
        </div>
      )}
    </div>
  );
}
