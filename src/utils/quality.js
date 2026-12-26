export const QUALITIES = [
  { value: "720p", label: "720p (HD)", extra: -2 },
  { value: "1080p", label: "1080p (Full HD)", extra: 0 },
  { value: "4K", label: "4K (Ultra HD)", extra: 3 },
];

export const DEFAULT_QUALITY = "1080p";

export function priceForQuality(basePrice, quality) {
  const option = QUALITIES.find((item) => item.value === quality);
  const price = basePrice + (option ? option.extra : 0);
  return Math.max(0.99, Math.round(price * 100) / 100);
}

export function cartKey(id, quality) {
  return `${id}-${quality}`;
}
