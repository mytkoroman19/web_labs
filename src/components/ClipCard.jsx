import PrimaryButton from "./PrimaryButton";
import { formatViews } from "../utils/format";
import "./ClipCard.css";

function ClipCard({ clip, highlighted = false, size = "default" }) {
  const { image, song, artist, description, views } = clip;
  const youtubeUrl = `https://www.youtube.com/results?search_query=${encodeURIComponent(`${artist} ${song}`)}`;

  return (
    <article className={`clip-card clip-card--${size}`}>
      <img className="clip-card__image" src={image} alt={`${artist} - ${song}`} />
      <div className="clip-card__body">
        <h3 className="clip-card__title">
          {song}
          <br />
          {artist}
        </h3>
        <p className="clip-card__text">{description}</p>
        <div className="clip-card__footer">
          <span className="clip-card__views">
            {formatViews(views)}
            <small> views</small>
          </span>
          <PrimaryButton href={youtubeUrl} variant={highlighted ? "filled" : "outline"}>
            Watch Now
          </PrimaryButton>
        </div>
      </div>
    </article>
  );
}

export default ClipCard;
