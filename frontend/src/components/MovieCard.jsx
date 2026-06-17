import React from "react";
import { useNavigate } from "react-router-dom";
import { useApp } from "../context/AppContext";

export default function MovieCard({ content }) {
  const navigate = useNavigate();
  const { toggleMyList, isInMyList } = useApp();
  const inList = isInMyList(content.id);

  const placeholder = `https://via.placeholder.com/300x170/1a1a1a/ffffff?text=${encodeURIComponent(content.title)}`;

  return (
    <div
      className="movie-card rounded-md overflow-hidden bg-gray-900 relative group"
      style={{ width: "200px", minWidth: "200px" }}
    >
      {/* Thumbnail */}
      <div
        className="cursor-pointer"
        onClick={() => navigate(`/content/${content.id}`)}
      >
        <img
          src={content.thumbnail || placeholder}
          alt={content.title}
          className="w-full h-28 object-cover"
          onError={(e) => { e.target.src = placeholder; }}
        />
      </div>

      {/* Hover info overlay */}
      <div className="absolute inset-0 bg-black/0 group-hover:bg-black/50 transition-all duration-300 pointer-events-none" />

      {/* Bottom bar (always visible) */}
      <div className="p-2">
        <p className="text-white text-xs font-semibold truncate">{content.title}</p>
        <div className="flex items-center gap-1 mt-0.5">
          <span className="text-gray-400 text-xs">{content.year}</span>
          <span className="text-gray-600 text-xs">•</span>
          <span className="text-gray-400 text-xs capitalize">{content.type}</span>
          {content.rating && (
            <>
              <span className="text-gray-600 text-xs">•</span>
              <span className="border border-gray-500 text-gray-400 text-xs px-1 rounded">{content.rating}</span>
            </>
          )}
        </div>
      </div>

      {/* Hover actions */}
      <div className="absolute top-2 right-2 flex flex-col gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
        <button
          onClick={() => navigate(`/content/${content.id}`)}
          className="bg-white text-black text-xs px-2 py-1 rounded font-bold hover:bg-gray-200"
        >
          ▶ Play
        </button>
        <button
          onClick={() => toggleMyList(content)}
          className={`text-xs px-2 py-1 rounded font-bold border ${
            inList
              ? "bg-red-600 text-white border-red-600"
              : "bg-black/70 text-white border-white/50 hover:bg-white/20"
          }`}
        >
          {inList ? "✓ Added" : "+ List"}
        </button>
      </div>
    </div>
  );
}
