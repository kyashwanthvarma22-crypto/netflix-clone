import React, { useEffect, useState } from "react";
import {
  getContent, addContent, updateContent, deleteContent,
  getUsers, createUser, updateUser, deleteUser,
} from "../api";
import { useApp } from "../context/AppContext";

const GENRES = ["Action", "Comedy", "Drama", "Horror", "Sci-Fi", "Fantasy", "Animation", "Thriller", "Romance", "Documentary", "Other"];
const RATINGS = ["G", "PG", "PG-13", "R", "NC-17", "TV-Y", "TV-G", "TV-PG", "TV-14", "TV-MA"];
const AVATARS = ["👩","👦","👧","👨","👶","🧑","👴","👵","🦸","🧙","🧛","🤖","🐱","🦊","🐸","🦁"];

const emptyContent = { title: "", description: "", genre: "Action", year: new Date().getFullYear(), rating: "PG-13", duration: "", type: "movie", thumbnail: "", videoUrl: "", featured: false };
const emptyUser = { name: "", avatar: "🧑", pin: "" };

export default function Admin() {
  const { notify } = useApp();
  const [tab, setTab] = useState("content"); // "content" | "users"
  const [content, setContent] = useState([]);
  const [users, setUsers] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [editItem, setEditItem] = useState(null); // null = add new
  const [form, setForm] = useState(emptyContent);
  const [userForm, setUserForm] = useState(emptyUser);
  const [editUser, setEditUser] = useState(null);
  const [showUserForm, setShowUserForm] = useState(false);
  const [thumbFile, setThumbFile] = useState(null);
  const [filterType, setFilterType] = useState("");
  const [search, setSearch] = useState("");

  useEffect(() => { fetchAll(); }, []);

  const fetchAll = async () => {
    const [c, u] = await Promise.all([getContent(), getUsers()]);
    setContent(c);
    setUsers(u);
  };

  // ─── Content CRUD ──────────────────────────────────────────────────────────

  const openAddContent = () => {
    setForm(emptyContent);
    setEditItem(null);
    setThumbFile(null);
    setShowForm(true);
  };

  const openEditContent = (item) => {
    setForm({ ...item });
    setEditItem(item);
    setThumbFile(null);
    setShowForm(true);
  };

  const handleSaveContent = async () => {
    if (!form.title.trim()) { alert("Title is required"); return; }
    const fd = new FormData();
    Object.entries(form).forEach(([k, v]) => fd.append(k, v));
    if (thumbFile) fd.append("thumbnail", thumbFile);

    try {
      if (editItem) {
        const updated = await updateContent(editItem.id, fd);
        setContent((prev) => prev.map((c) => c.id === updated.id ? updated : c));
        notify(`Updated "${updated.title}"`);
      } else {
        const created = await addContent(fd);
        setContent((prev) => [...prev, created]);
        notify(`Added "${created.title}"`);
      }
      setShowForm(false);
    } catch (e) {
      notify("Error saving content", "error");
    }
  };

  const handleDeleteContent = async (id, title) => {
    if (!window.confirm(`Delete "${title}"?`)) return;
    await deleteContent(id);
    setContent((prev) => prev.filter((c) => c.id !== id));
    notify(`Deleted "${title}"`, "info");
  };

  // ─── User CRUD ─────────────────────────────────────────────────────────────

  const openAddUser = () => {
    setUserForm(emptyUser);
    setEditUser(null);
    setShowUserForm(true);
  };

  const openEditUser = (user) => {
    setUserForm({ name: user.name, avatar: user.avatar, pin: user.pin || "" });
    setEditUser(user);
    setShowUserForm(true);
  };

  const handleSaveUser = async () => {
    if (!userForm.name.trim()) { alert("Name is required"); return; }
    if (editUser) {
      const updated = await updateUser(editUser.id, userForm);
      setUsers((prev) => prev.map((u) => u.id === updated.id ? updated : u));
      notify(`Updated profile "${updated.name}"`);
    } else {
      const created = await createUser(userForm);
      setUsers((prev) => [...prev, created]);
      notify(`Created profile "${created.name}"`);
    }
    setShowUserForm(false);
  };

  const handleDeleteUser = async (id, name) => {
    if (!window.confirm(`Delete profile "${name}"?`)) return;
    await deleteUser(id);
    setUsers((prev) => prev.filter((u) => u.id !== id));
    notify(`Deleted "${name}"`, "info");
  };

  // ─── Filtered content ──────────────────────────────────────────────────────
  const filtered = content
    .filter((c) => !filterType || c.type === filterType)
    .filter((c) => !search || c.title.toLowerCase().includes(search.toLowerCase()));

  return (
    <div className="min-h-screen bg-netflix-dark pt-16 pb-16">
      {/* Header */}
      <div className="bg-gray-900/80 border-b border-gray-800 px-4 md:px-12 py-4 flex items-center justify-between">
        <div>
          <h1 className="text-white text-2xl font-bold">⚙ Admin Panel</h1>
          <p className="text-gray-400 text-xs mt-0.5">Manage your Netflix clone content</p>
        </div>
        <div className="flex gap-2">
          <button
            onClick={() => setTab("content")}
            className={`px-4 py-2 rounded text-sm font-medium transition-colors ${tab === "content" ? "bg-netflix-red text-white" : "bg-gray-800 text-gray-300 hover:bg-gray-700"}`}
          >
            🎬 Content ({content.length})
          </button>
          <button
            onClick={() => setTab("users")}
            className={`px-4 py-2 rounded text-sm font-medium transition-colors ${tab === "users" ? "bg-netflix-red text-white" : "bg-gray-800 text-gray-300 hover:bg-gray-700"}`}
          >
            👥 Profiles ({users.length})
          </button>
        </div>
      </div>

      <div className="px-4 md:px-12 py-8">

        {/* ══ CONTENT TAB ═══════════════════════════════════════════════════ */}
        {tab === "content" && (
          <>
            {/* Toolbar */}
            <div className="flex flex-wrap gap-3 mb-6 items-center">
              <button
                onClick={openAddContent}
                className="bg-netflix-red text-white px-5 py-2 rounded font-bold hover:bg-red-700 transition-colors flex items-center gap-2"
              >
                + Add Content
              </button>
              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search..."
                className="bg-gray-800 text-white px-3 py-2 rounded border border-gray-600 text-sm w-48"
              />
              {[["", "All"], ["movie", "Movies"], ["tv", "TV Shows"]].map(([v, l]) => (
                <button key={v} onClick={() => setFilterType(v)}
                  className={`px-3 py-1.5 rounded text-sm transition-colors ${filterType === v ? "bg-white text-black font-semibold" : "bg-gray-800 text-gray-300 hover:bg-gray-700"}`}>
                  {l}
                </button>
              ))}
            </div>

            {/* Content table */}
            <div className="overflow-x-auto rounded-lg border border-gray-800">
              <table className="w-full text-sm">
                <thead className="bg-gray-900 text-gray-400 text-xs uppercase">
                  <tr>
                    <th className="px-4 py-3 text-left">Thumbnail</th>
                    <th className="px-4 py-3 text-left">Title</th>
                    <th className="px-4 py-3 text-left">Type</th>
                    <th className="px-4 py-3 text-left">Genre</th>
                    <th className="px-4 py-3 text-left">Year</th>
                    <th className="px-4 py-3 text-left">Featured</th>
                    <th className="px-4 py-3 text-left">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-800">
                  {filtered.map((item) => (
                    <tr key={item.id} className="bg-gray-900/40 hover:bg-gray-800/60 transition-colors">
                      <td className="px-4 py-3">
                        <img
                          src={item.thumbnail || `https://via.placeholder.com/80x45/1a1a1a/fff?text=${encodeURIComponent(item.title.slice(0,3))}`}
                          alt=""
                          className="w-20 h-11 object-cover rounded"
                          onError={(e) => e.target.src = "https://via.placeholder.com/80x45/1a1a1a/fff?text=?"}
                        />
                      </td>
                      <td className="px-4 py-3">
                        <p className="text-white font-medium">{item.title}</p>
                        <p className="text-gray-500 text-xs truncate max-w-xs">{item.description?.slice(0, 60)}{item.description?.length > 60 ? "..." : ""}</p>
                      </td>
                      <td className="px-4 py-3">
                        <span className={`px-2 py-0.5 rounded text-xs ${item.type === "movie" ? "bg-blue-900 text-blue-300" : "bg-purple-900 text-purple-300"}`}>
                          {item.type === "movie" ? "🎬 Movie" : "📺 TV"}
                        </span>
                      </td>
                      <td className="px-4 py-3 text-gray-300">{item.genre}</td>
                      <td className="px-4 py-3 text-gray-300">{item.year}</td>
                      <td className="px-4 py-3">
                        {item.featured ? <span className="text-yellow-400 text-xs font-bold">⭐ Featured</span> : <span className="text-gray-600 text-xs">—</span>}
                      </td>
                      <td className="px-4 py-3">
                        <div className="flex gap-2">
                          <button onClick={() => openEditContent(item)}
                            className="bg-gray-700 hover:bg-gray-600 text-white px-3 py-1 rounded text-xs transition-colors">
                            Edit
                          </button>
                          <button onClick={() => handleDeleteContent(item.id, item.title)}
                            className="bg-red-900/60 hover:bg-red-800 text-red-300 px-3 py-1 rounded text-xs transition-colors">
                            Delete
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
              {filtered.length === 0 && (
                <div className="text-center py-12 text-gray-500">No content found</div>
              )}
            </div>
          </>
        )}

        {/* ══ USERS TAB ═════════════════════════════════════════════════════ */}
        {tab === "users" && (
          <>
            <div className="flex gap-3 mb-6">
              <button
                onClick={openAddUser}
                className="bg-netflix-red text-white px-5 py-2 rounded font-bold hover:bg-red-700 transition-colors"
              >
                + Add Profile
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
              {users.map((user) => (
                <div key={user.id} className="bg-gray-900 border border-gray-800 rounded-xl p-5 flex flex-col items-center gap-3">
                  <div className="text-5xl">{user.avatar}</div>
                  <div className="text-center">
                    <p className="text-white font-semibold">{user.name}</p>
                    <p className="text-gray-500 text-xs mt-0.5">
                      {user.pin ? "🔒 Has PIN" : "No PIN"}
                    </p>
                  </div>
                  <div className="flex gap-2">
                    <button onClick={() => openEditUser(user)}
                      className="bg-gray-700 hover:bg-gray-600 text-white px-3 py-1 rounded text-xs">
                      Edit
                    </button>
                    <button onClick={() => handleDeleteUser(user.id, user.name)}
                      className="bg-red-900/60 hover:bg-red-800 text-red-300 px-3 py-1 rounded text-xs">
                      Delete
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </>
        )}
      </div>

      {/* ══ CONTENT FORM MODAL ═════════════════════════════════════════════ */}
      {showForm && (
        <Modal onClose={() => setShowForm(false)}>
          <h2 className="text-white text-xl font-bold mb-6">
            {editItem ? `Edit: ${editItem.title}` : "Add New Content"}
          </h2>

          <div className="space-y-4 max-h-[65vh] overflow-y-auto pr-2">
            {/* Title */}
            <Field label="Title *">
              <input value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })}
                className="input" placeholder="e.g. The Matrix" />
            </Field>

            {/* Description */}
            <Field label="Description">
              <textarea value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })}
                className="input h-20 resize-none" placeholder="Short description..." />
            </Field>

            {/* Type, Genre, Year, Rating in 2-col grid */}
            <div className="grid grid-cols-2 gap-3">
              <Field label="Type">
                <select value={form.type} onChange={(e) => setForm({ ...form, type: e.target.value })} className="input">
                  <option value="movie">🎬 Movie</option>
                  <option value="tv">📺 TV Show</option>
                </select>
              </Field>
              <Field label="Genre">
                <select value={form.genre} onChange={(e) => setForm({ ...form, genre: e.target.value })} className="input">
                  {GENRES.map((g) => <option key={g}>{g}</option>)}
                </select>
              </Field>
              <Field label="Year">
                <input type="number" value={form.year} onChange={(e) => setForm({ ...form, year: e.target.value })}
                  className="input" min="1900" max="2099" />
              </Field>
              <Field label="Rating">
                <select value={form.rating} onChange={(e) => setForm({ ...form, rating: e.target.value })} className="input">
                  {RATINGS.map((r) => <option key={r}>{r}</option>)}
                </select>
              </Field>
            </div>

            {/* Duration */}
            <Field label="Duration (e.g. 2h 10m or 3 Seasons)">
              <input value={form.duration} onChange={(e) => setForm({ ...form, duration: e.target.value })}
                className="input" placeholder="2h 10m" />
            </Field>

            {/* Thumbnail URL */}
            <Field label="Thumbnail URL (or upload below)">
              <input value={form.thumbnail} onChange={(e) => setForm({ ...form, thumbnail: e.target.value })}
                className="input" placeholder="https://..." />
            </Field>

            {/* Thumbnail file upload */}
            <Field label="Upload Thumbnail Image">
              <input type="file" accept="image/*" onChange={(e) => setThumbFile(e.target.files[0])}
                className="text-gray-300 text-sm" />
              {thumbFile && <p className="text-green-400 text-xs mt-1">✓ {thumbFile.name}</p>}
            </Field>

            {/* Video URL */}
            <Field label="Video URL (mp4 link)">
              <input value={form.videoUrl} onChange={(e) => setForm({ ...form, videoUrl: e.target.value })}
                className="input" placeholder="https://..." />
            </Field>

            {/* Featured */}
            <label className="flex items-center gap-3 cursor-pointer">
              <input type="checkbox" checked={!!form.featured}
                onChange={(e) => setForm({ ...form, featured: e.target.checked })}
                className="w-4 h-4 accent-netflix-red" />
              <span className="text-gray-300 text-sm">⭐ Featured on Home page (hero banner)</span>
            </label>

            {/* Thumbnail preview */}
            {(form.thumbnail || thumbFile) && (
              <div>
                <p className="text-gray-400 text-xs mb-1">Preview:</p>
                <img
                  src={thumbFile ? URL.createObjectURL(thumbFile) : form.thumbnail}
                  alt="preview"
                  className="h-24 rounded object-cover border border-gray-700"
                  onError={(e) => e.target.style.display = "none"}
                />
              </div>
            )}
          </div>

          <div className="flex gap-3 justify-end mt-6 pt-4 border-t border-gray-700">
            <button onClick={() => setShowForm(false)}
              className="border border-gray-600 text-gray-300 px-5 py-2 rounded hover:bg-gray-800">
              Cancel
            </button>
            <button onClick={handleSaveContent}
              className="bg-netflix-red text-white px-6 py-2 rounded font-bold hover:bg-red-700">
              {editItem ? "Save Changes" : "Add Content"}
            </button>
          </div>
        </Modal>
      )}

      {/* ══ USER FORM MODAL ════════════════════════════════════════════════ */}
      {showUserForm && (
        <Modal onClose={() => setShowUserForm(false)}>
          <h2 className="text-white text-xl font-bold mb-6">
            {editUser ? `Edit: ${editUser.name}` : "Add Profile"}
          </h2>

          {/* Avatar picker */}
          <div className="mb-4">
            <label className="text-gray-400 text-sm block mb-2">Avatar</label>
            <div className="flex flex-wrap gap-2">
              {AVATARS.map((av) => (
                <button key={av} onClick={() => setUserForm({ ...userForm, avatar: av })}
                  className={`text-2xl p-1.5 rounded border-2 transition-all ${userForm.avatar === av ? "border-netflix-red scale-110" : "border-transparent hover:border-gray-500"}`}>
                  {av}
                </button>
              ))}
            </div>
          </div>

          <Field label="Name *">
            <input value={userForm.name} onChange={(e) => setUserForm({ ...userForm, name: e.target.value })}
              className="input" placeholder="Profile name" />
          </Field>
          <div className="mt-3" />
          <Field label="PIN (optional, max 6 digits)">
            <input type="password" maxLength={6} value={userForm.pin}
              onChange={(e) => setUserForm({ ...userForm, pin: e.target.value })}
              className="input" placeholder="Leave blank for no PIN" />
          </Field>

          <div className="flex gap-3 justify-end mt-6">
            <button onClick={() => setShowUserForm(false)}
              className="border border-gray-600 text-gray-300 px-5 py-2 rounded hover:bg-gray-800">
              Cancel
            </button>
            <button onClick={handleSaveUser}
              className="bg-netflix-red text-white px-6 py-2 rounded font-bold hover:bg-red-700">
              {editUser ? "Save" : "Add Profile"}
            </button>
          </div>
        </Modal>
      )}

      {/* Global input style injected via style tag */}
      <style>{`.input { width: 100%; background: #1f1f1f; color: white; padding: 8px 12px; border-radius: 6px; border: 1px solid #374151; font-size: 14px; }`}</style>
    </div>
  );
}

// ─── Helpers ──────────────────────────────────────────────────────────────────
function Modal({ children, onClose }) {
  return (
    <div className="fixed inset-0 bg-black/80 modal-backdrop z-50 flex items-center justify-center p-4">
      <div className="bg-gray-900 border border-gray-700 rounded-xl p-6 w-full max-w-lg relative shadow-2xl">
        <button onClick={onClose}
          className="absolute top-4 right-4 text-gray-400 hover:text-white text-xl">✕</button>
        {children}
      </div>
    </div>
  );
}

function Field({ label, children }) {
  return (
    <div>
      <label className="text-gray-400 text-xs block mb-1">{label}</label>
      {children}
    </div>
  );
}
