import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { getContentById, getContent } from "../api";
import { useApp } from "../context/AppContext";
import MovieCard from "../components/MovieCard";

export default function MovieDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { toggleMyList, isInMyList } = useApp();
  const [content, setContent] = useState(null);
  const [related, setRelated] = useState([]);
  const [loading, setLoading] = useState(true);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    setLoading(true);
    setPlaying(false);
    getContentById(id)
      .then((data) => {
        setContent(data);
        return getContent({ genre: data.genre });
      })
      .then((r) => setRelated(r.filter((c) => c.id !== id).slice(0, 8)))
      .catch(console.error)
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) {
    return (
      <div className="min-h-screen bg-netflix-dark flex items-center justify-center pt-16">
        <div className="text-white text-xl">Loading...</div>
      </div>
    );
  }

  if (!content) {
    return (
      <div className="min-h-screen bg-netflix-dark flex items-center justify-center pt-16">
        <div className="text-center">
          <p className="text-white text-xl mb-4">Content not found</p>
          <button onClick={() => navigate("/home")} className="text-netflix-red hover:underline">
            Go Home
          </button>
        </div>
      </div>
    );
  }

  const inList = isInMyList(content.id);
  const placeholder = `https://via.placeholder.com/1280x720/1a1a1a/ffffff?text=${encodeURIComponent(content.title)}`;

  return (
    <div className="min-h-screen bg-netflix-dark pb-16">
      {/* Hero */}
      <div className="relative w-full h-[60vh] md:h-[70vh]">
        <img
          src={content.banner || content.thumbnail || placeholder}
          alt={content.title}
          className="w-full h-full object-cover"
          onError={(e) => { e.target.src = placeholder; }}
        />
        <div className="hero-gradient absolute inset-0" />

        {/* Back button */}
        <button
          onClick={() => navigate(-1)}
          className="absolute top-20 left-4 md:left-12 text-white bg-black/50 hover:bg-black/70 rounded-full w-10 h-10 flex items-center justify-center text-xl transition-colors"
        >
          ←
        </button>
      </div>

      {/* Content info */}
      <div className="px-4 md:px-12 -mt-20 relative z-10">
        <h1 className="text-white font-black text-3xl md:text-5xl mb-3">{content.title}</h1>

        {/* Meta */}
        <div className="flex flex-wrap gap-3 items-center mb-4 text-sm">
          <span className="text-green-400 font-bold">{content.year}</span>
          {content.rating && (
            <span className="border border-gray-400 text-gray-300 px-2 py-0.5 rounded text-xs">{content.rating}</span>
          )}
          <span className="text-gray-300">{content.duration}</span>
          <span className="bg-gray-700 text-gray-200 px-2 py-0.5 rounded text-xs capitalize">{content.type}</span>
          <span className="text-gray-400">{content.genre}</span>
        </div>

        {/* Action buttons */}
        <div className="flex flex-wrap gap-3 mb-6">
          <button
            onClick={() => setPlaying(true)}
            className="flex items-center gap-2 bg-white text-black font-bold px-8 py-2.5 rounded hover:bg-gray-200 transition-colors"
          >
            ▶ Play
          </button>
          <button
            onClick={() => toggleMyList(content)}
            className={`flex items-center gap-2 font-bold px-6 py-2.5 rounded transition-colors border ${
              inList
                ? "bg-gray-700 text-white border-gray-600"
                : "bg-transparent text-white border-white/50 hover:bg-white/10"
            }`}
          >
            {inList ? "✓ In My List" : "+ My List"}
          </button>
        </div>

        {/* Description */}
        <p className="text-gray-200 text-sm md:text-base max-w-2xl mb-8 leading-relaxed">
          {content.description}
        </p>

        {/* Video player placeholder or real player */}
        {playing && (
          <div className="mb-10">
            {content.videoUrl ? (
              <video
                src={content.videoUrl}
                controls
                autoPlay
                className="w-full max-w-4xl rounded-lg shadow-2xl"
              />
            ) : (
              <div className="w-full max-w-4xl bg-gray-900 border border-gray-700 rounded-lg h-64 flex flex-col items-center justify-center">
                <div className="text-5xl mb-3">🎬</div>
                <p className="text-white font-semibold">{content.title}</p>
                <p className="text-gray-400 text-sm mt-1">No video URL added yet.</p>
                <p className="text-gray-500 text-xs mt-1">Add one in the Admin panel.</p>
              </div>
            )}
          </div>
        )}

        {/* Related */}
        {related.length > 0 && (
          <div>
            <h2 className="text-white text-xl font-semibold mb-4">More Like This</h2>
            <div className="flex flex-wrap gap-4">
              {related.map((item) => (
                <MovieCard key={item.id} content={item} />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
