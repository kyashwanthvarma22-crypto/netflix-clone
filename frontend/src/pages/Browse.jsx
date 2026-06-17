import React, { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { getContent, getGenres } from "../api";
import MovieCard from "../components/MovieCard";

export default function Browse() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [content, setContent] = useState([]);
  const [genres, setGenres] = useState([]);
  const [loading, setLoading] = useState(true);

  const type = searchParams.get("type") || "";
  const genre = searchParams.get("genre") || "";

  useEffect(() => {
    setLoading(true);
    Promise.all([getContent({ type, genre }), getGenres()])
      .then(([c, g]) => { setContent(c); setGenres(g); })
      .catch(console.error)
      .finally(() => setLoading(false));
  }, [type, genre]);

  const setFilter = (key, val) => {
    const params = new URLSearchParams(searchParams);
    if (val) params.set(key, val);
    else params.delete(key);
    setSearchParams(params);
  };

  return (
    <div className="min-h-screen bg-netflix-dark pt-20 pb-16 px-4 md:px-12">
      <h1 className="text-white text-2xl font-bold mb-6">
        {type === "movie" ? "🎬 Movies" : type === "tv" ? "📺 TV Shows" : "Browse All"}
      </h1>

      {/* Filters */}
      <div className="flex flex-wrap gap-3 mb-8">
        {/* Type filter */}
        <div className="flex gap-2">
          {[["", "All"], ["movie", "Movies"], ["tv", "TV Shows"]].map(([val, label]) => (
            <button
              key={val}
              onClick={() => setFilter("type", val)}
              className={`px-4 py-1.5 rounded-full text-sm font-medium transition-colors ${
                type === val
                  ? "bg-white text-black"
                  : "bg-gray-800 text-gray-300 hover:bg-gray-700"
              }`}
            >
              {label}
            </button>
          ))}
        </div>

        {/* Genre filter */}
        <select
          value={genre}
          onChange={(e) => setFilter("genre", e.target.value)}
          className="bg-gray-800 text-gray-300 px-3 py-1.5 rounded text-sm border border-gray-600"
        >
          <option value="">All Genres</option>
          {genres.map((g) => (
            <option key={g} value={g}>{g}</option>
          ))}
        </select>
      </div>

      {/* Results */}
      {loading ? (
        <div className="text-white text-center py-20">Loading...</div>
      ) : content.length === 0 ? (
        <div className="text-gray-400 text-center py-20">
          <div className="text-5xl mb-4">🎭</div>
          <p className="text-lg">No content found</p>
          <p className="text-sm mt-2">Try changing filters</p>
        </div>
      ) : (
        <div className="flex flex-wrap gap-4">
          {content.map((item) => (
            <MovieCard key={item.id} content={item} />
          ))}
        </div>
      )}
    </div>
  );
}
