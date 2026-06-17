const express = require("express");
const cors = require("cors");
const { v4: uuidv4 } = require("uuid");
const multer = require("multer");
const path = require("path");
const fs = require("fs");

const app = express();
const PORT = 5000;

// ─── Middleware ───────────────────────────────────────────────────────────────
app.use(cors());
app.use(express.json());
app.use("/uploads", express.static(path.join(__dirname, "uploads")));

// Create uploads folder if it doesn't exist
if (!fs.existsSync("uploads")) fs.mkdirSync("uploads");

// ─── Multer (for image uploads) ───────────────────────────────────────────────
const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, "uploads/"),
  filename: (req, file, cb) =>
    cb(null, Date.now() + path.extname(file.originalname)),
});
const upload = multer({ storage });

// ─── In-Memory Database ───────────────────────────────────────────────────────
// We store data in memory (restarts reset it – perfect for learning!)

let users = [
  { id: "1", name: "Alice", avatar: "👩", pin: "1234" },
  { id: "2", name: "Bob", avatar: "👦", pin: "5678" },
  { id: "3", name: "Kids", avatar: "👶", pin: "" },
];

let movies = [
  {
    id: "m1",
    title: "Inception",
    description: "A thief enters dreams to steal secrets.",
    genre: "Sci-Fi",
    year: 2010,
    rating: "PG-13",
    duration: "2h 28m",
    type: "movie",
    thumbnail:
      "https://image.tmdb.org/t/p/w500/9gk7adHYeDvHkCSEqAvQNLV5Uge.jpg",
    banner:
      "https://image.tmdb.org/t/p/original/s3TBrRGB1iav7gFOCNx3H31MoES.jpg",
    videoUrl: "",
    featured: true,
  },
  {
    id: "m2",
    title: "The Dark Knight",
    description: "Batman faces the Joker, a criminal mastermind.",
    genre: "Action",
    year: 2008,
    rating: "PG-13",
    duration: "2h 32m",
    type: "movie",
    thumbnail:
      "https://image.tmdb.org/t/p/w500/qJ2tW6WMUDux911r6m7haRef0WH.jpg",
    banner:
      "https://image.tmdb.org/t/p/original/nMKdUUepR0i5zn0y1T4CejMaNyk.jpg",
    videoUrl: "",
    featured: false,
  },
  {
    id: "m3",
    title: "Interstellar",
    description: "Astronauts travel through a wormhole to save humanity.",
    genre: "Sci-Fi",
    year: 2014,
    rating: "PG-13",
    duration: "2h 49m",
    type: "movie",
    thumbnail:
      "https://image.tmdb.org/t/p/w500/gEU2QniE6E77NI6lCU6MxlNBvIx.jpg",
    banner:
      "https://image.tmdb.org/t/p/original/rAiYTfKGqDCRIIqo664sY9XZIvQ.jpg",
    videoUrl: "",
    featured: false,
  },
  {
    id: "m4",
    title: "Avengers: Endgame",
    description: "The Avengers assemble one last time to reverse Thanos.",
    genre: "Action",
    year: 2019,
    rating: "PG-13",
    duration: "3h 1m",
    type: "movie",
    thumbnail:
      "https://image.tmdb.org/t/p/w500/or06FN3Dka5tukK1e9sl16pB3iy.jpg",
    banner:
      "https://image.tmdb.org/t/p/original/7RyHsO4yDXtBv1zUU3mTpHeQ0d5.jpg",
    videoUrl: "",
    featured: false,
  },
  {
    id: "m5",
    title: "The Lion King",
    description: "Simba learns to embrace his role as king.",
    genre: "Animation",
    year: 1994,
    rating: "G",
    duration: "1h 28m",
    type: "movie",
    thumbnail:
      "https://image.tmdb.org/t/p/w500/sKCr78MXSLixwmZ8DyJLrpMsd15.jpg",
    banner:
      "https://image.tmdb.org/t/p/original/wXsQvli6tWqja51pYxXNG1LFIGV.jpg",
    videoUrl: "",
    featured: false,
  },
  {
    id: "t1",
    title: "Stranger Things",
    description: "Kids uncover supernatural mysteries in their small town.",
    genre: "Horror",
    year: 2016,
    rating: "TV-14",
    duration: "4 Seasons",
    type: "tv",
    thumbnail:
      "https://image.tmdb.org/t/p/w500/49WJfeN0moxb9IPfGn8AIqMGskD.jpg",
    banner:
      "https://image.tmdb.org/t/p/original/rcA17r3hfHtRrk3Xs3hXrgGeSGT.jpg",
    videoUrl: "",
    featured: false,
  },
  {
    id: "t2",
    title: "Breaking Bad",
    description: "A teacher turns to cooking meth after a cancer diagnosis.",
    genre: "Drama",
    year: 2008,
    rating: "TV-MA",
    duration: "5 Seasons",
    type: "tv",
    thumbnail:
      "https://image.tmdb.org/t/p/w500/ggFHVNu6YYI5L9pCfOacjizRGt.jpg",
    banner:
      "https://image.tmdb.org/t/p/original/tsRy63Mu5cu8etL1X7ZLyf7UP1M.jpg",
    videoUrl: "",
    featured: false,
  },
  {
    id: "t3",
    title: "The Witcher",
    description: "A monster hunter struggles to find his place in the world.",
    genre: "Fantasy",
    year: 2019,
    rating: "TV-MA",
    duration: "3 Seasons",
    type: "tv",
    thumbnail:
      "https://image.tmdb.org/t/p/w500/7vjaCdMw15FEbXyLQTVa04URsPm.jpg",
    banner:
      "https://image.tmdb.org/t/p/original/jBJWaqoSCiARWtfV0GlqHrcdidd.jpg",
    videoUrl: "",
    featured: false,
  },
];

let watchlist = {}; // { userId: [contentId, ...] }
let myList = {};    // { userId: [contentId, ...] }

// ─── Helper ───────────────────────────────────────────────────────────────────
const findContent = (id) => movies.find((m) => m.id === id);

// ═══════════════════════════════════════════════════════════════════════════════
//  USERS
// ═══════════════════════════════════════════════════════════════════════════════

// GET all users
app.get("/api/users", (req, res) => {
  res.json(users);
});

// POST create user
app.post("/api/users", (req, res) => {
  const { name, avatar, pin } = req.body;
  if (!name) return res.status(400).json({ error: "Name is required" });
  const user = { id: uuidv4(), name, avatar: avatar || "🧑", pin: pin || "" };
  users.push(user);
  res.status(201).json(user);
});

// PUT update user
app.put("/api/users/:id", (req, res) => {
  const idx = users.findIndex((u) => u.id === req.params.id);
  if (idx === -1) return res.status(404).json({ error: "User not found" });
  users[idx] = { ...users[idx], ...req.body };
  res.json(users[idx]);
});

// DELETE user
app.delete("/api/users/:id", (req, res) => {
  users = users.filter((u) => u.id !== req.params.id);
  res.json({ success: true });
});

// POST verify user PIN
app.post("/api/users/:id/verify-pin", (req, res) => {
  const user = users.find((u) => u.id === req.params.id);
  if (!user) return res.status(404).json({ error: "User not found" });
  if (user.pin && user.pin !== req.body.pin)
    return res.status(401).json({ error: "Wrong PIN" });
  res.json({ success: true, user });
});

// ═══════════════════════════════════════════════════════════════════════════════
//  CONTENT (Movies & TV Shows)
// ═══════════════════════════════════════════════════════════════════════════════

// GET all content (with optional filters)
app.get("/api/content", (req, res) => {
  let result = [...movies];
  const { type, genre, search } = req.query;
  if (type) result = result.filter((m) => m.type === type);
  if (genre) result = result.filter((m) => m.genre === genre);
  if (search)
    result = result.filter((m) =>
      m.title.toLowerCase().includes(search.toLowerCase())
    );
  res.json(result);
});

// GET featured content
app.get("/api/content/featured", (req, res) => {
  const featured = movies.find((m) => m.featured) || movies[0];
  res.json(featured);
});

// GET single content
app.get("/api/content/:id", (req, res) => {
  const item = findContent(req.params.id);
  if (!item) return res.status(404).json({ error: "Not found" });
  res.json(item);
});

// POST add content (with optional thumbnail upload)
app.post("/api/content", upload.single("thumbnail"), (req, res) => {
  const { title, description, genre, year, rating, duration, type, videoUrl, featured } =
    req.body;
  if (!title) return res.status(400).json({ error: "Title is required" });

  const thumbnail = req.file
    ? `http://localhost:${PORT}/uploads/${req.file.filename}`
    : req.body.thumbnail || "";

  const item = {
    id: uuidv4(),
    title,
    description: description || "",
    genre: genre || "Other",
    year: parseInt(year) || new Date().getFullYear(),
    rating: rating || "PG",
    duration: duration || "",
    type: type || "movie",
    thumbnail,
    banner: thumbnail,
    videoUrl: videoUrl || "",
    featured: featured === "true" || featured === true,
  };

  // If this is featured, un-feature others
  if (item.featured) movies = movies.map((m) => ({ ...m, featured: false }));

  movies.push(item);
  res.status(201).json(item);
});

// PUT update content
app.put("/api/content/:id", upload.single("thumbnail"), (req, res) => {
  const idx = movies.findIndex((m) => m.id === req.params.id);
  if (idx === -1) return res.status(404).json({ error: "Not found" });

  const thumbnail = req.file
    ? `http://localhost:${PORT}/uploads/${req.file.filename}`
    : req.body.thumbnail || movies[idx].thumbnail;

  const updated = { ...movies[idx], ...req.body, thumbnail };
  if (updated.featured) movies = movies.map((m) => ({ ...m, featured: false }));
  movies[idx] = { ...updated, featured: updated.featured === "true" || updated.featured === true };
  res.json(movies[idx]);
});

// DELETE content
app.delete("/api/content/:id", (req, res) => {
  movies = movies.filter((m) => m.id !== req.params.id);
  res.json({ success: true });
});

// ═══════════════════════════════════════════════════════════════════════════════
//  MY LIST (per user)
// ═══════════════════════════════════════════════════════════════════════════════

// GET my list
app.get("/api/mylist/:userId", (req, res) => {
  const ids = myList[req.params.userId] || [];
  res.json(ids.map(findContent).filter(Boolean));
});

// POST add to list
app.post("/api/mylist/:userId/:contentId", (req, res) => {
  const { userId, contentId } = req.params;
  if (!myList[userId]) myList[userId] = [];
  if (!myList[userId].includes(contentId)) myList[userId].push(contentId);
  res.json({ success: true });
});

// DELETE remove from list
app.delete("/api/mylist/:userId/:contentId", (req, res) => {
  const { userId, contentId } = req.params;
  if (myList[userId])
    myList[userId] = myList[userId].filter((id) => id !== contentId);
  res.json({ success: true });
});

// ─── GET genres ───────────────────────────────────────────────────────────────
app.get("/api/genres", (req, res) => {
  const genres = [...new Set(movies.map((m) => m.genre))];
  res.json(genres);
});

// ─── Start ────────────────────────────────────────────────────────────────────
app.listen(PORT, () => {
  console.log(`\n🚀 Netflix Clone API running at http://localhost:${PORT}\n`);
});
