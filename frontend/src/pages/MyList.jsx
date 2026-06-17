import React from "react";
import { useNavigate } from "react-router-dom";
import { useApp } from "../context/AppContext";
import MovieCard from "../components/MovieCard";

export default function MyList() {
  const { myList } = useApp();
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-netflix-dark pt-20 pb-16 px-4 md:px-12">
      <h1 className="text-white text-2xl md:text-3xl font-bold mb-8">My List</h1>

      {myList.length === 0 ? (
        <div className="text-center py-24">
          <div className="text-6xl mb-4">📋</div>
          <p className="text-gray-400 text-lg mb-2">Your list is empty</p>
          <p className="text-gray-500 text-sm mb-6">Add movies and shows to watch later</p>
          <button
            onClick={() => navigate("/home")}
            className="bg-netflix-red text-white px-6 py-2.5 rounded font-bold hover:bg-red-700 transition-colors"
          >
            Browse Content
          </button>
        </div>
      ) : (
        <div className="flex flex-wrap gap-4">
          {myList.map((item) => (
            <MovieCard key={item.id} content={item} />
          ))}
        </div>
      )}
    </div>
  );
}
