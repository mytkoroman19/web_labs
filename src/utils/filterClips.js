export const emptyFilters = {
  artist: "",
  genre: "",
  minViews: "",
  maxViews: "",
  ratingEnabled: false,
  rating: 4,
};

export function toQueryParams(filters) {
  const params = {};
  if (filters.artist) params.artist = filters.artist;
  if (filters.genre) params.genre = filters.genre;
  if (filters.minViews !== "") params.minViews = filters.minViews;
  if (filters.maxViews !== "") params.maxViews = filters.maxViews;
  if (filters.ratingEnabled) params.rating = filters.rating;
  return params;
}

export function fromSearchParams(searchParams) {
  const rating = searchParams.get("rating");
  return {
    artist: searchParams.get("artist") || "",
    genre: searchParams.get("genre") || "",
    minViews: searchParams.get("minViews") || "",
    maxViews: searchParams.get("maxViews") || "",
    ratingEnabled: rating !== null,
    rating: rating !== null ? Number(rating) : emptyFilters.rating,
  };
}

export function searchClips(clips, search) {
  const query = search.trim().toLowerCase();
  if (!query) return clips;

  return clips.filter((clip) =>
    [clip.song, clip.artist, clip.genre, clip.description, clip.about, clip.year]
      .join(" ")
      .toLowerCase()
      .includes(query)
  );
}
