export function formatViews(views) {
  if (views >= 1e9) return (views / 1e9).toFixed(1) + "B";
  if (views >= 1e6) return Math.round(views / 1e6) + "M";
  return String(views);
}

export function formatDuration(seconds) {
  const min = Math.floor(seconds / 60);
  const sec = String(seconds % 60).padStart(2, "0");
  return `${min}:${sec}`;
}

export function formatPrice(price) {
  return `$${price.toFixed(2)}`;
}
