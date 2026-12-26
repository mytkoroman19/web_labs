export const emptyFilters = {
  artist: "",
  genre: "",
  minViews: "",
  maxViews: "",
  ratingEnabled: false,
  rating: 4,
};

export function filterClips(clips, filters, search) {
  const query = search.trim().toLowerCase();
  const minViews = filters.minViews === "" ? null : Number(filters.minViews) * 1e6;
  const maxViews = filters.maxViews === "" ? null : Number(filters.maxViews) * 1e6;

  return clips.filter((clip) => {
    if (filters.artist && clip.artist !== filters.artist) return false;
    if (filters.genre && clip.genre !== filters.genre) return false;
    if (minViews !== null && clip.views < minViews) return false;
    if (maxViews !== null && clip.views > maxViews) return false;
    if (filters.ratingEnabled && clip.rating < filters.rating) return false;

    if (query) {
      const text = [clip.song, clip.artist, clip.genre, clip.description, clip.about, clip.year]
        .join(" ")
        .toLowerCase();
      if (!text.includes(query)) return false;
    }

    return true;
  });
}

export function uniqueValues(clips, key) {
  return [...new Set(clips.map((clip) => clip[key]))].sort();
}
