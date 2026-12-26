import { Link } from "react-router-dom";
import PrimaryButton from "./PrimaryButton";
import { formatViews } from "../utils/format";
import "./ClipCard.css";

function ClipCard({ clip, highlighted = false, size = "default" }) {
  const { id, image, song, artist, description, views } = clip;
  const link = `/catalog/${id}`;

  return (
    <article className={`clip-card clip-card--${size}`}>
      <Link to={link} className="clip-card__image-link">
        <img className="clip-card__image" src={image} alt={`${artist} - ${song}`} />
      </Link>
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
          <PrimaryButton to={link} variant={highlighted ? "filled" : "outline"}>
            View more
          </PrimaryButton>
        </div>
      </div>
    </article>
  );
}

export default ClipCard;
