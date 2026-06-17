import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useApp } from "../context/AppContext";
import { getUsers, createUser, updateUser, deleteUser } from "../api";

const AVATARS = ["👩", "👦", "👧", "👨", "👶", "🧑", "👴", "👵", "🦸", "🧙", "🧛", "🤖"];

export default function ProfileSelect() {
  const { setCurrentUser } = useApp();
  const navigate = useNavigate();
  const [users, setUsers] = useState([]);
  const [pinModal, setPinModal] = useState(null); // user needing PIN
  const [pin, setPin] = useState("");
  const [pinError, setPinError] = useState("");
  const [editModal, setEditModal] = useState(null); // user being edited
  const [addModal, setAddModal] = useState(false);
  const [form, setForm] = useState({ name: "", avatar: "🧑", pin: "" });
  const [loading, setLoading] = useState(true);
  const [managing, setManaging] = useState(false);

  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = async () => {
    try {
      const data = await getUsers();
      setUsers(data);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  const selectUser = (user) => {
    if (managing) return;
    if (user.pin) {
      setPinModal(user);
      setPin("");
      setPinError("");
    } else {
      setCurrentUser(user);
      navigate("/home");
    }
  };

  const handlePinSubmit = async () => {
    if (pin === pinModal.pin) {
      setCurrentUser(pinModal);
      navigate("/home");
      setPinModal(null);
    } else {
      setPinError("Wrong PIN. Try again.");
    }
  };

  const handleAdd = async () => {
    if (!form.name.trim()) return;
    const user = await createUser(form);
    setUsers((prev) => [...prev, user]);
    setAddModal(false);
    setForm({ name: "", avatar: "🧑", pin: "" });
  };

  const handleEdit = async () => {
    const updated = await updateUser(editModal.id, form);
    setUsers((prev) => prev.map((u) => (u.id === updated.id ? updated : u)));
    setEditModal(null);
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this profile?")) return;
    await deleteUser(id);
    setUsers((prev) => prev.filter((u) => u.id !== id));
    setEditModal(null);
  };

  const openEdit = (user) => {
    setForm({ name: user.name, avatar: user.avatar, pin: user.pin || "" });
    setEditModal(user);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-netflix-dark flex items-center justify-center">
        <div className="text-white text-xl">Loading...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-netflix-dark flex flex-col items-center justify-center">
      {/* Header logo */}
      <div className="absolute top-6 left-8">
        <span className="text-netflix-red font-black text-3xl tracking-tighter">YASHWATCH</span>
      </div>

      <h1 className="text-white text-3xl md:text-5xl font-semibold mb-12">
        {managing ? "Manage Profiles" : "Who's watching?"}
      </h1>

      {/* Profiles grid */}
      <div className="flex flex-wrap justify-center gap-6 mb-10 max-w-2xl">
        {users.map((user) => (
          <div
            key={user.id}
            className="flex flex-col items-center gap-2 group cursor-pointer"
            onClick={() => managing ? openEdit(user) : selectUser(user)}
          >
            <div className={`relative w-24 h-24 rounded-md overflow-hidden border-2 transition-all
              ${managing ? "border-gray-500 group-hover:border-white" : "border-transparent group-hover:border-white"}`}
            >
              <div className="w-full h-full bg-gray-700 flex items-center justify-center text-5xl">
                {user.avatar}
              </div>
              {managing && (
                <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
                  <span className="text-white text-2xl">✏️</span>
                </div>
              )}
              {user.pin && !managing && (
                <div className="absolute bottom-0 right-0 bg-black/70 p-0.5">
                  <span className="text-white text-xs">🔒</span>
                </div>
              )}
            </div>
            <span className="text-gray-400 group-hover:text-white text-sm transition-colors">
              {user.name}
            </span>
          </div>
        ))}

        {/* Add Profile */}
        {users.length < 5 && (
          <div
            onClick={() => { setAddModal(true); setForm({ name: "", avatar: "🧑", pin: "" }); }}
            className="flex flex-col items-center gap-2 cursor-pointer group"
          >
            <div className="w-24 h-24 rounded-md border-2 border-gray-600 group-hover:border-white flex items-center justify-center text-gray-500 group-hover:text-white text-4xl transition-all bg-gray-800/30">
              +
            </div>
            <span className="text-gray-500 group-hover:text-white text-sm transition-colors">Add Profile</span>
          </div>
        )}
      </div>

      {/* Manage / Done */}
      <button
        onClick={() => setManaging(!managing)}
        className="border border-gray-500 text-gray-400 hover:text-white hover:border-white px-8 py-2 text-sm transition-colors rounded"
      >
        {managing ? "Done" : "Manage Profiles"}
      </button>

      {/* ─── PIN Modal ─── */}
      {pinModal && (
        <Modal onClose={() => setPinModal(null)}>
          <div className="text-center">
            <div className="text-6xl mb-4">{pinModal.avatar}</div>
            <h2 className="text-white text-xl font-bold mb-1">{pinModal.name}</h2>
            <p className="text-gray-400 text-sm mb-4">Enter your PIN</p>
            <input
              type="password"
              maxLength={6}
              value={pin}
              onChange={(e) => setPin(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handlePinSubmit()}
              className="bg-gray-800 text-white text-center text-2xl tracking-widest w-36 py-2 rounded border border-gray-600 block mx-auto"
              placeholder="••••"
              autoFocus
            />
            {pinError && <p className="text-red-500 text-sm mt-2">{pinError}</p>}
            <button
              onClick={handlePinSubmit}
              className="mt-4 bg-netflix-red text-white px-8 py-2 rounded font-bold hover:bg-red-700 block mx-auto"
            >
              Continue
            </button>
          </div>
        </Modal>
      )}

      {/* ─── Add Profile Modal ─── */}
      {addModal && (
        <Modal onClose={() => setAddModal(false)}>
          <ProfileForm
            title="Add Profile"
            form={form}
            setForm={setForm}
            onSave={handleAdd}
            onCancel={() => setAddModal(false)}
          />
        </Modal>
      )}

      {/* ─── Edit Profile Modal ─── */}
      {editModal && (
        <Modal onClose={() => setEditModal(null)}>
          <ProfileForm
            title="Edit Profile"
            form={form}
            setForm={setForm}
            onSave={handleEdit}
            onCancel={() => setEditModal(null)}
            onDelete={() => handleDelete(editModal.id)}
          />
        </Modal>
      )}
    </div>
  );
}

// ─── Reusable Modal ────────────────────────────────────────────────────────────
function Modal({ children, onClose }) {
  return (
    <div className="fixed inset-0 bg-black/80 modal-backdrop z-50 flex items-center justify-center p-4">
      <div className="bg-gray-900 border border-gray-700 rounded-xl p-8 w-full max-w-md relative">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-400 hover:text-white text-xl"
        >
          ✕
        </button>
        {children}
      </div>
    </div>
  );
}

// ─── Profile Form ──────────────────────────────────────────────────────────────
const AVATARS_LIST = ["👩", "👦", "👧", "👨", "👶", "🧑", "👴", "👵", "🦸", "🧙", "🧛", "🤖", "🐱", "🦊", "🐸", "🦁"];

function ProfileForm({ title, form, setForm, onSave, onCancel, onDelete }) {
  return (
    <div>
      <h2 className="text-white text-xl font-bold mb-6">{title}</h2>

      {/* Avatar picker */}
      <div className="mb-4">
        <label className="text-gray-400 text-sm block mb-2">Choose Avatar</label>
        <div className="flex flex-wrap gap-2">
          {AVATARS_LIST.map((av) => (
            <button
              key={av}
              onClick={() => setForm({ ...form, avatar: av })}
              className={`text-2xl p-1.5 rounded border-2 transition-all ${
                form.avatar === av ? "border-netflix-red scale-110" : "border-transparent hover:border-gray-500"
              }`}
            >
              {av}
            </button>
          ))}
        </div>
      </div>

      {/* Name */}
      <label className="text-gray-400 text-sm block mb-1">Name *</label>
      <input
        value={form.name}
        onChange={(e) => setForm({ ...form, name: e.target.value })}
        placeholder="Profile name"
        className="w-full bg-gray-800 text-white px-3 py-2 rounded border border-gray-600 mb-4"
      />

      {/* PIN */}
      <label className="text-gray-400 text-sm block mb-1">PIN (optional)</label>
      <input
        type="password"
        maxLength={6}
        value={form.pin}
        onChange={(e) => setForm({ ...form, pin: e.target.value })}
        placeholder="Leave blank for no PIN"
        className="w-full bg-gray-800 text-white px-3 py-2 rounded border border-gray-600 mb-6"
      />

      <div className="flex gap-3 justify-end">
        {onDelete && (
          <button
            onClick={onDelete}
            className="text-gray-400 hover:text-red-500 text-sm px-3 py-2 transition-colors mr-auto"
          >
            Delete Profile
          </button>
        )}
        <button onClick={onCancel} className="border border-gray-600 text-gray-300 px-5 py-2 rounded hover:bg-gray-800">
          Cancel
        </button>
        <button
          onClick={onSave}
          className="bg-netflix-red text-white px-5 py-2 rounded font-bold hover:bg-red-700"
        >
          Save
        </button>
      </div>
    </div>
  );
}
