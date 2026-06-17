import React, { useState } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { useApp } from "../context/AppContext";

export default function Navbar() {
  const { currentUser, setCurrentUser, searchQuery, setSearchQuery } = useApp();
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) navigate("/search");
  };

  const handleSignOut = () => {
    setCurrentUser(null);
    navigate("/");
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-40 bg-gradient-to-b from-black/90 to-transparent px-4 md:px-12 py-3 flex items-center justify-between">
      {/* Left: Logo + Links */}
      <div className="flex items-center gap-6">
        {/* Netflix Logo */}
        <Link to="/home">
          <span className="text-netflix-red font-black text-2xl md:text-3xl tracking-tighter select-none">
            YASHWATCH
          </span>
        </Link>

        {/* Desktop nav links */}
        <div className="hidden md:flex gap-5 text-sm text-gray-300">
          <Link to="/home" className={`hover:text-white transition-colors ${location.pathname === "/home" ? "text-white font-semibold" : ""}`}>Home</Link>
          <Link to="/browse?type=tv" className="hover:text-white transition-colors">TV Shows</Link>
          <Link to="/browse?type=movie" className="hover:text-white transition-colors">Movies</Link>
          <Link to="/mylist" className={`hover:text-white transition-colors ${location.pathname === "/mylist" ? "text-white font-semibold" : ""}`}>My List</Link>
          <Link to="/admin" className="hover:text-white transition-colors text-yellow-400">⚙ Admin</Link>
        </div>
      </div>

      {/* Right: Search + Profile */}
      <div className="flex items-center gap-3">
        {/* Search */}
        <form onSubmit={handleSearch} className="flex items-center">
          {searchOpen ? (
            <input
              autoFocus
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onBlur={() => !searchQuery && setSearchOpen(false)}
              placeholder="Titles, genres..."
              className="bg-black/80 border border-white/40 text-white text-sm px-3 py-1.5 rounded w-48 md:w-64"
            />
          ) : (
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              className="text-white text-xl hover:text-gray-300"
              title="Search"
            >
              🔍
            </button>
          )}
        </form>

        {/* Profile dropdown */}
        <div className="relative">
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="flex items-center gap-2 text-white hover:text-gray-300"
          >
            <span className="text-2xl">{currentUser?.avatar}</span>
            <span className="hidden md:block text-sm">{currentUser?.name}</span>
            <span className="text-xs">{menuOpen ? "▲" : "▼"}</span>
          </button>

          {menuOpen && (
            <div className="absolute right-0 top-10 bg-black/95 border border-gray-700 rounded-lg w-44 py-2 shadow-xl">
              <Link
                to="/"
                onClick={() => setMenuOpen(false)}
                className="block px-4 py-2 text-sm text-gray-300 hover:bg-gray-800"
              >
                Switch Profile
              </Link>
              <Link
                to="/admin"
                onClick={() => setMenuOpen(false)}
                className="block px-4 py-2 text-sm text-yellow-400 hover:bg-gray-800"
              >
                ⚙ Admin Panel
              </Link>
              <hr className="border-gray-700 my-1" />
              <button
                onClick={handleSignOut}
                className="block w-full text-left px-4 py-2 text-sm text-gray-300 hover:bg-gray-800"
              >
                Sign Out
              </button>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
}
