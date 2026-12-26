import "./Tile.css";

function formatViews(views) {
  if (views >= 1e9) return (views / 1e9).toFixed(1) + "B";
  if (views >= 1e6) return (views / 1e6).toFixed(1) + "M";
  return String(views);
}

function formatDuration(seconds) {
  const min = Math.floor(seconds / 60);
  const sec = String(seconds % 60).padStart(2, "0");
  return `${min}:${sec}`;
}

function Tile({ image, song, artist, views, duration }) {
  return (
    <article className="tile">
      <img className="tile__image" src={image} alt={`${artist} - ${song}`} />
      <h3 className="tile__heading">{song}</h3>
      <p className="tile__text">
        Music video by {artist}. It has {formatViews(views)} views on YouTube
        and lasts {formatDuration(duration)}.
      </p>
    </article>
  );
}

export default Tile;
