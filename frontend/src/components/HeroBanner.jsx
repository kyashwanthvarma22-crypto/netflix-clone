import React from "react";
import { useNavigate } from "react-router-dom";
import { useApp } from "../context/AppContext";

export default function HeroBanner({ content }) {
  const navigate = useNavigate();
  const { toggleMyList, isInMyList } = useApp();
  if (!content) return null;

  const inList = isInMyList(content.id);
  const bg = content.banner || content.thumbnail;
  const placeholder = `https://via.placeholder.com/1280x720/1a1a1a/ffffff?text=${encodeURIComponent(content.title)}`;

  return (
    <div className="relative w-full h-[80vh] min-h-[500px] overflow-hidden">
      {/* Background image */}
      <img
        src={bg || placeholder}
        alt={content.title}
        className="absolute inset-0 w-full h-full object-cover"
        onError={(e) => { e.target.src = placeholder; }}
      />

      {/* Gradient overlays */}
      <div className="hero-gradient absolute inset-0" />

      {/* Content */}
      <div className="absolute bottom-16 left-4 md:left-12 max-w-lg">
        <h1 className="text-white font-black text-4xl md:text-6xl mb-3 leading-tight drop-shadow-lg">
          {content.title}
        </h1>
        <div className="flex items-center gap-3 mb-3 text-sm">
          <span className="text-green-400 font-bold">
            {content.year}
          </span>
          {content.rating && (
            <span className="border border-gray-400 text-gray-300 px-2 py-0.5 rounded text-xs">
              {content.rating}
            </span>
          )}
          <span className="text-gray-300">{content.duration}</span>
          <span className="text-gray-300 capitalize">{content.genre}</span>
        </div>
        <p className="text-gray-200 text-sm md:text-base mb-6 line-clamp-3 drop-shadow">
          {content.description}
        </p>

        <div className="flex gap-3 flex-wrap">
          <button
            onClick={() => navigate(`/content/${content.id}`)}
            className="flex items-center gap-2 bg-white text-black font-bold px-6 py-2.5 rounded hover:bg-gray-200 transition-colors text-sm"
          >
            ▶ Play
          </button>
          <button
            onClick={() => toggleMyList(content)}
            className={`flex items-center gap-2 font-bold px-6 py-2.5 rounded transition-colors text-sm ${
              inList
                ? "bg-gray-600/80 text-white hover:bg-gray-700/80"
                : "bg-gray-600/60 text-white hover:bg-gray-600/80"
            }`}
          >
            {inList ? "✓ In My List" : "+ My List"}
          </button>
          <button
            onClick={() => navigate(`/content/${content.id}`)}
            className="flex items-center gap-2 bg-gray-600/60 text-white font-bold px-6 py-2.5 rounded hover:bg-gray-600/80 transition-colors text-sm"
          >
            ℹ More Info
          </button>
        </div>
      </div>
    </div>
  );
}
