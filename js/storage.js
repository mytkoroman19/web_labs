const STORAGE_KEY = "clips_data";

function normalizeClip(c, index) {
  const defaults = clips[index % clips.length] || clips[0];
  return {
    id: c.id != null ? c.id : index + 1,
    artist: c.artist || defaults.artist,
    song: c.song || defaults.song,
    duration: c.duration != null ? Number(c.duration) : defaults.duration,
    views: c.views != null ? Number(c.views) : defaults.views,
    image: c.image && String(c.image).indexOf("assets/") === 0
      ? c.image
      : "assets/clip" + ((index % 8) + 1) + ".jpg",
    lastUpdated: c.lastUpdated || defaults.lastUpdated || "recently"
  };
}

function loadClips() {
  const raw = localStorage.getItem(STORAGE_KEY);
  if (raw) {
    try {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed) && parsed.length) {
        return parsed.map(normalizeClip);
      }
    } catch (e) {}
  }
  const initial = clips.map(normalizeClip);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(initial));
  return initial;
}

function saveClips(list) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(list.map(normalizeClip)));
}

function getNextId(list) {
  if (!list.length) return 1;
  return Math.max.apply(null, list.map(function (c) { return c.id; })) + 1;
}

function getClipById(id) {
  return loadClips().find(function (c) {
    return c.id === Number(id);
  });
}
