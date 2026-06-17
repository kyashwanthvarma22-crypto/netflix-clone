# 🎬 Netflux – Your Netflix Clone

A complete Netflix clone with profiles, movies, TV shows, search, My List, and an Admin panel.

---

## 📁 Folder Structure

```
netflix-clone/
├── backend/          ← The server (API)
│   ├── server.js     ← Main backend file
│   └── package.json
└── frontend/         ← The website (React)
    ├── public/
    │   └── index.html
    ├── src/
    │   ├── App.jsx
    │   ├── api.js
    │   ├── index.js
    │   ├── index.css
    │   ├── context/
    │   │   └── AppContext.jsx
    │   ├── components/
    │   │   ├── Navbar.jsx
    │   │   ├── HeroBanner.jsx
    │   │   ├── MovieCard.jsx
    │   │   ├── ContentRow.jsx
    │   │   └── Toast.jsx
    │   └── pages/
    │       ├── ProfileSelect.jsx
    │       ├── Home.jsx
    │       ├── Browse.jsx
    │       ├── MovieDetail.jsx
    │       ├── MyList.jsx
    │       ├── SearchResults.jsx
    │       └── Admin.jsx
    └── package.json
```

---

## 🚀 HOW TO RUN – Step by Step (For Complete Beginners)

### STEP 1: Install Node.js

1. Go to **https://nodejs.org**
2. Click the big green button **"LTS"** (recommended)
3. Download and install it (just click Next → Next → Finish)
4. To check it worked: open Terminal (Mac) or Command Prompt (Windows) and type:
   ```
   node --version
   ```
   You should see something like `v20.x.x` ✅

---

### STEP 2: Open Terminal / Command Prompt

- **Windows**: Press `Win + R`, type `cmd`, press Enter
- **Mac**: Press `Cmd + Space`, type "Terminal", press Enter

---

### STEP 3: Start the Backend (Server)

In your terminal, type these commands ONE BY ONE:

```bash
cd netflix-clone/backend
npm install
node server.js
```

You should see:
```
🚀 Netflix Clone API running at http://localhost:5000
```

✅ **Leave this terminal open! Don't close it.**

---

### STEP 4: Start the Frontend (Website)

Open a **NEW** terminal window (keep the old one open too!).

Type these commands ONE BY ONE:

```bash
cd netflix-clone/frontend
npm install
npm start
```

This will:
1. Install everything needed (takes 1-2 minutes)
2. Open your browser automatically at **http://localhost:3000**

---

### STEP 5: Use Your App! 🎉

Your browser will open with the Netflix profile selection screen.

---

## 🎮 What You Can Do

### 👤 Profiles
- **Select a profile** → click on any face on the home screen
- **PIN protection** → Alice has PIN `1234`, Bob has PIN `5678`
- **Add profile** → click the `+` button
- **Edit/Delete profiles** → click "Manage Profiles"

### 🏠 Home Page
- See the big featured movie at the top (Hero Banner)
- Scroll rows of movies and TV shows
- Hover a card to see Play + Add to List buttons

### 🎬 Browse
- Filter by Movies, TV Shows, or Genre
- Click any card to see its details

### 🔍 Search
- Click the 🔍 icon in the navbar
- Type any title or genre

### 📋 My List
- Click `+ My List` on any card
- Find all saved content under "My List" in navbar

### ⚙ Admin Panel
Go to `/admin` or click "Admin" in the navbar:

**Add a Movie/Show:**
1. Click "+ Add Content"
2. Fill in Title, Description, Genre, Year
3. Paste a thumbnail image URL (from Google Images → right-click → Copy image address)
4. OR upload an image file directly
5. Check "Featured" if you want it on the home page hero banner
6. Click "Add Content"

**Edit/Delete content:**
- Find the item in the table → click Edit or Delete

**Manage Profiles:**
- Switch to the "Profiles" tab
- Add, edit, or delete profiles

---

## 🔧 Common Problems & Fixes

### ❌ "npm is not recognized"
→ You haven't installed Node.js yet. Go to Step 1.

### ❌ "Port 3000 already in use"
→ Type `Y` and press Enter when it asks to use a different port.

### ❌ Can't connect to backend
→ Make sure the backend terminal is still running (Step 3).
→ Check you're at `http://localhost:3000` not something else.

### ❌ Images not showing
→ That's normal for local images. Use public image URLs like:
   `https://image.tmdb.org/t/p/w500/YOUR_IMAGE.jpg`
   Find movie images at: https://www.themoviedb.org

### ❌ npm install fails
→ Try: `npm install --legacy-peer-deps`

---

## 💡 Tips for Beginners

- **Two terminals needed**: one for backend, one for frontend
- **Backend = port 5000**, Frontend = **port 3000**
- Data resets when you restart the backend (it's stored in memory)
- To save data permanently, you'd need to add a database (like MongoDB) later
- All movie data is pre-loaded with 8 sample items

---

## 🌟 Features Summary

| Feature | Works? |
|---------|--------|
| Profile selection screen | ✅ |
| PIN lock on profiles | ✅ |
| Add / Edit / Delete profiles | ✅ |
| Hero banner with featured movie | ✅ |
| Horizontal scrolling rows | ✅ |
| Movie detail page | ✅ |
| My List (per user) | ✅ |
| Search by title | ✅ |
| Browse by type & genre | ✅ |
| Admin: Add movies | ✅ |
| Admin: Add TV shows | ✅ |
| Admin: Edit content | ✅ |
| Admin: Delete content | ✅ |
| Admin: Upload thumbnail | ✅ |
| Admin: Set featured | ✅ |
| Video player (with URL) | ✅ |
| Toast notifications | ✅ |
| Responsive design | ✅ |
| Tailwind CSS styling | ✅ |

Enjoy your Netflix clone! 🍿
