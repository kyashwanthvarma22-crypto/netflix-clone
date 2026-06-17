import React, { useEffect, useState } from "react";
import { getContent, getFeatured } from "../api";
import HeroBanner from "../components/HeroBanner";
import ContentRow from "../components/ContentRow";

export default function Home() {
  const [featured, setFeatured] = useState(null);
  const [all, setAll] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([getFeatured(), getContent()])
      .then(([feat, content]) => {
        setFeatured(feat);
        setAll(content);
      })
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen bg-netflix-dark flex items-center justify-center pt-16">
        <div className="text-white text-xl">Loading...</div>
      </div>
    );
  }

  const movies = all.filter((c) => c.type === "movie");
  const tvShows = all.filter((c) => c.type === "tv");

  // Group by genre
  const genres = [...new Set(all.map((c) => c.genre))];

  return (
    <div className="bg-netflix-dark min-h-screen pb-16">
      <HeroBanner content={featured} />

      <div className="mt-4">
        <ContentRow title="🎬 Movies" items={movies} />
        <ContentRow title="📺 TV Shows" items={tvShows} />
        {genres.map((genre) => (
          <ContentRow
            key={genre}
            title={genre}
            items={all.filter((c) => c.genre === genre)}
          />
        ))}
      </div>
    </div>
  );
}
