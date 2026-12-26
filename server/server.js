const express = require("express");
const cors = require("cors");
const path = require("path");

const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, "..")));

let clips = [
  { id: 1, artist: "The Weeknd", song: "Blinding Lights", duration: 200, views: 4500000000, image: "assets/clip1.jpg", lastUpdated: "2 hours ago" },
  { id: 2, artist: "Billie Eilish", song: "Bad Guy", duration: 194, views: 1800000000, image: "assets/clip2.jpg", lastUpdated: "5 hours ago" },
  { id: 3, artist: "Drake", song: "God's Plan", duration: 199, views: 1600000000, image: "assets/clip3.jpg", lastUpdated: "1 day ago" },
  { id: 4, artist: "Dua Lipa", song: "Levitating", duration: 203, views: 980000000, image: "assets/clip4.jpg", lastUpdated: "3 hours ago" },
  { id: 5, artist: "Post Malone", song: "Circles", duration: 215, views: 1100000000, image: "assets/clip5.jpg", lastUpdated: "6 hours ago" },
  { id: 6, artist: "Ariana Grande", song: "7 rings", duration: 179, views: 1500000000, image: "assets/clip6.jpg", lastUpdated: "12 hours ago" },
  { id: 7, artist: "Ed Sheeran", song: "Shape of You", duration: 233, views: 6300000000, image: "assets/clip7.jpg", lastUpdated: "4 hours ago" },
  { id: 8, artist: "Taylor Swift", song: "Anti-Hero", duration: 201, views: 850000000, image: "assets/clip8.jpg", lastUpdated: "8 hours ago" }
];

function validate(body) {
  const errors = [];
  const artist = String(body.artist || "").trim();
  const song = String(body.song || "").trim();
  const duration = Number(body.duration);
  const views = Number(body.views);

  if (artist.length < 2) errors.push("Ім'я виконавця має містити мінімум 2 символи.");
  if (song.length < 1) errors.push("Назва пісні обов'язкова.");
  if (!Number.isInteger(duration) || duration < 1 || duration > 3600) {
    errors.push("Тривалість має бути цілим числом від 1 до 3600 секунд.");
  }
  if (!Number.isInteger(views) || views < 0) {
    errors.push("Кількість переглядів має бути цілим невід'ємним числом.");
  }
  return { errors, data: { artist, song, duration, views } };
}

function findIndex(id) {
  return clips.findIndex((c) => c.id === Number(id));
}

function searchAndSort(search, sort) {
  let result = clips.slice();

  const q = String(search || "").trim().toLowerCase();
  if (q !== "") {
    result = result.filter((c) =>
      c.artist.toLowerCase().includes(q) ||
      c.song.toLowerCase().includes(q)
    );
  }

  if (sort === "asc") {
    result.sort((a, b) => a.views - b.views);
  } else if (sort === "desc") {
    result.sort((a, b) => b.views - a.views);
  }
  return result;
}

app.get("/api/clips", (req, res) => {
  const { search, sort } = req.query;
  res.json(searchAndSort(search, sort));
});

app.get("/api/clips/total", (req, res) => {
  const list = searchAndSort(req.query.search);
  const total = list.reduce((sum, c) => sum + c.views, 0);
  res.json({ total, count: list.length });
});

app.get("/api/clips/:id", (req, res) => {
  const idx = findIndex(req.params.id);
  if (idx === -1) return res.status(404).json({ error: "Кліп не знайдено" });
  res.json(clips[idx]);
});

app.post("/api/clips", (req, res) => {
  const { errors, data } = validate(req.body);
  if (errors.length) return res.status(400).json({ errors });

  const id = clips.length ? Math.max(...clips.map((c) => c.id)) + 1 : 1;
  const clip = {
    id,
    ...data,
    image: `assets/clip${((id - 1) % 8) + 1}.jpg`,
    lastUpdated: "just now"
  };
  clips.push(clip);
  res.status(201).json(clip);
});

app.put("/api/clips/:id", (req, res) => {
  const idx = findIndex(req.params.id);
  if (idx === -1) return res.status(404).json({ error: "Кліп не знайдено" });

  const { errors, data } = validate(req.body);
  if (errors.length) return res.status(400).json({ errors });

  clips[idx] = { ...clips[idx], ...data, lastUpdated: "just now" };
  res.json(clips[idx]);
});

app.delete("/api/clips/:id", (req, res) => {
  const idx = findIndex(req.params.id);
  if (idx === -1) return res.status(404).json({ error: "Кліп не знайдено" });

  clips.splice(idx, 1);
  res.status(204).end();
});

app.listen(PORT, () => {
  console.log(`Server: http://localhost:${PORT}`);
  console.log(`API:    http://localhost:${PORT}/api/clips`);
});
