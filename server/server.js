const express = require("express");
const cors = require("cors");
const path = require("path");

const app = express();
const PORT = Number(process.env.PORT) || 3000;
const DELAY_MS = Number(process.env.DELAY_MS ?? 600);

app.use(cors());
app.use(express.json());
app.use("/assets", express.static(path.join(__dirname, "assets")));

app.use("/api", (req, res, next) => {
  setTimeout(next, DELAY_MS);
});

let clips = [
  {"id": 1, "artist": "The Weeknd", "song": "Blinding Lights", "genre": "Electronic", "year": 2020, "duration": 200, "views": 4500000000, "rating": 5, "price": 9.99, "image": "assets/clip1.svg", "description": "Night city, neon lights and a retro synth-pop sound that takes you straight back to the 80s.", "about": "The video follows a night drive through a glowing city with a cinematic, slightly dark mood. Bright synths and a fast beat make it one of the most energetic clips in the catalog.", "lastUpdated": "2 hours ago"},
  {"id": 2, "artist": "Billie Eilish", "song": "Bad Guy", "genre": "Pop", "year": 2019, "duration": 194, "views": 1800000000, "rating": 4, "price": 7.99, "image": "assets/clip2.svg", "description": "A minimal bass line, whispered vocals and bright, strange scenes in every frame.", "about": "Simple sets, bold colours and unexpected visual jokes keep the attention from the first second to the last. A great example of how a minimal track can feel huge.", "lastUpdated": "5 hours ago"},
  {"id": 3, "artist": "Drake", "song": "God's Plan", "genre": "Hip-Hop", "year": 2018, "duration": 199, "views": 1600000000, "rating": 4, "price": 8.49, "image": "assets/clip3.svg", "description": "A feel-good hip-hop video about giving back and sharing joy with the people around.", "about": "Instead of a classic story, the clip shows real people and real emotions. A calm beat and a positive message made it one of the most popular hip-hop videos.", "lastUpdated": "1 day ago"},
  {"id": 4, "artist": "Dua Lipa", "song": "Levitating", "genre": "Pop", "year": 2020, "duration": 203, "views": 980000000, "rating": 5, "price": 9.49, "image": "assets/clip4.svg", "description": "Disco vibes, glitter and a space-themed dance party with an unforgettable chorus.", "about": "Retro disco style meets modern pop production. The clip is full of movement, light and dancing, so it is a perfect choice for a party playlist.", "lastUpdated": "3 hours ago"},
  {"id": 5, "artist": "Post Malone", "song": "Circles", "genre": "Pop", "year": 2019, "duration": 215, "views": 1100000000, "rating": 4, "price": 6.99, "image": "assets/clip5.svg", "description": "A calm, melancholic track with soft guitars and a story that keeps going in circles.", "about": "A quiet, thoughtful clip with warm colours and a slow pace. It fits evening listening and shows a softer side of the artist.", "lastUpdated": "6 hours ago"},
  {"id": 6, "artist": "Ariana Grande", "song": "7 rings", "genre": "Pop", "year": 2019, "duration": 179, "views": 1500000000, "rating": 4, "price": 7.49, "image": "assets/clip6.svg", "description": "Pink tones, sparkling details and a confident hit about friendship and shopping.", "about": "The video is built around a pink palette and glamorous details. A catchy melody and confident lyrics made it a quick favourite among pop fans.", "lastUpdated": "12 hours ago"},
  {"id": 7, "artist": "Ed Sheeran", "song": "Shape of You", "genre": "Pop", "year": 2017, "duration": 233, "views": 6300000000, "rating": 5, "price": 10.99, "image": "assets/clip7.svg", "description": "A catchy rhythm and a light love story that became one of the most watched clips.", "about": "A simple love story with a light sense of humour and a rhythm that is hard to forget. One of the most viewed music videos ever.", "lastUpdated": "4 hours ago"},
  {"id": 8, "artist": "Taylor Swift", "song": "Anti-Hero", "genre": "Pop", "year": 2022, "duration": 201, "views": 850000000, "rating": 4, "price": 11.49, "image": "assets/clip8.svg", "description": "An honest and ironic look at yourself, told with humour and bright visual ideas.", "about": "The clip turns personal worries into funny and surreal scenes. It is a good example of storytelling in a modern pop video.", "lastUpdated": "8 hours ago"},
  {"id": 9, "artist": "Imagine Dragons", "song": "Believer", "genre": "Rock", "year": 2017, "duration": 217, "views": 2700000000, "rating": 5, "price": 8.99, "image": "assets/clip9.svg", "description": "Powerful drums, a heavy beat and an intense story about fighting your own pain.", "about": "Heavy drums and a dramatic story make this clip one of the strongest in the rock section. It is full of tension and energy from start to finish.", "lastUpdated": "2 days ago"}
];

const GENRES = ["Pop", "Rock", "Hip-Hop", "Electronic"];

function validate(body, current = {}) {
  const errors = [];
  const artist = String(body.artist ?? current.artist ?? "").trim();
  const song = String(body.song ?? current.song ?? "").trim();
  const duration = Number(body.duration ?? current.duration);
  const views = Number(body.views ?? current.views);
  const genre = String(body.genre ?? current.genre ?? "Pop");
  const year = Number(body.year ?? current.year ?? new Date().getFullYear());
  const rating = Number(body.rating ?? current.rating ?? 4);
  const price = Number(body.price ?? current.price ?? 9.99);

  if (artist.length < 2) errors.push("Ім'я виконавця має містити мінімум 2 символи.");
  if (song.length < 1) errors.push("Назва пісні обов'язкова.");
  if (!Number.isInteger(duration) || duration < 1 || duration > 3600) {
    errors.push("Тривалість має бути цілим числом від 1 до 3600 секунд.");
  }
  if (!Number.isInteger(views) || views < 0) {
    errors.push("Кількість переглядів має бути цілим невід'ємним числом.");
  }
  if (!GENRES.includes(genre)) errors.push(`Жанр має бути одним з: ${GENRES.join(", ")}.`);
  if (!Number.isInteger(year) || year < 1950 || year > 2100) errors.push("Рік має бути від 1950 до 2100.");
  if (!Number.isInteger(rating) || rating < 1 || rating > 5) errors.push("Рейтинг має бути цілим числом від 1 до 5.");
  if (Number.isNaN(price) || price < 0) errors.push("Ціна має бути невід'ємним числом.");

  return {
    errors,
    data: {
      artist,
      song,
      duration,
      views,
      genre,
      year,
      rating,
      price,
      description: String(body.description ?? current.description ?? ""),
      about: String(body.about ?? current.about ?? ""),
    },
  };
}

function findIndex(id) {
  return clips.findIndex((c) => c.id === Number(id));
}

function parseNumber(value, name) {
  if (value === undefined || value === "") return null;
  const number = Number(value);
  if (Number.isNaN(number) || number < 0) {
    const error = new Error(`Параметр '${name}' має бути невід'ємним числом.`);
    error.status = 400;
    throw error;
  }
  return number;
}

function filterAndSort(query) {
  const { search, sort, artist, genre } = query;
  const minViews = parseNumber(query.minViews, "minViews");
  const maxViews = parseNumber(query.maxViews, "maxViews");
  const rating = parseNumber(query.rating, "rating");

  let result = clips.slice();

  const q = String(search || "").trim().toLowerCase();
  if (q !== "") {
    result = result.filter((c) =>
      c.artist.toLowerCase().includes(q) ||
      c.song.toLowerCase().includes(q)
    );
  }

  if (artist) result = result.filter((c) => c.artist === artist);
  if (genre) result = result.filter((c) => c.genre === genre);
  if (minViews !== null) result = result.filter((c) => c.views >= minViews * 1e6);
  if (maxViews !== null) result = result.filter((c) => c.views <= maxViews * 1e6);
  if (rating !== null) result = result.filter((c) => c.rating >= rating);

  if (sort === "asc") {
    result.sort((a, b) => a.views - b.views);
  } else if (sort === "desc") {
    result.sort((a, b) => b.views - a.views);
  }
  return result;
}

app.get("/api/clips", (req, res) => {
  res.json(filterAndSort(req.query));
});

app.get("/api/clips/total", (req, res) => {
  const list = filterAndSort(req.query);
  const total = list.reduce((sum, c) => sum + c.views, 0);
  res.json({ total, count: list.length });
});

app.get("/api/filters", (req, res) => {
  const unique = (key) => [...new Set(clips.map((c) => c[key]))].sort();
  res.json({ artists: unique("artist"), genres: unique("genre") });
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
    image: `assets/clip${((id - 1) % 9) + 1}.svg`,
    lastUpdated: "just now",
  };
  clips.push(clip);
  res.status(201).json(clip);
});

app.put("/api/clips/:id", (req, res) => {
  const idx = findIndex(req.params.id);
  if (idx === -1) return res.status(404).json({ error: "Кліп не знайдено" });

  const { errors, data } = validate(req.body, clips[idx]);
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

app.use((req, res) => {
  res.status(404).json({ error: "Маршрут не знайдено" });
});

app.use((err, req, res, next) => {
  res.status(err.status || 500).json({ error: err.message || "Помилка сервера" });
});

app.listen(PORT, () => {
  console.log(`API:    http://localhost:${PORT}/api/clips`);
});
