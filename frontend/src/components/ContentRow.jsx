import React from "react";
import MovieCard from "./MovieCard";

export default function ContentRow({ title, items }) {
  if (!items || items.length === 0) return null;

  return (
    <div className="mb-8">
      <h2 className="text-white text-lg md:text-xl font-semibold mb-3 px-4 md:px-12">
        {title}
      </h2>
      <div className="scroll-row px-4 md:px-12">
        {items.map((item) => (
          <MovieCard key={item.id} content={item} />
        ))}
      </div>
    </div>
  );
}
