import { StarIcon } from "./Icons";
import "./RatingStars.css";

function RatingStars({ value, max = 5, size = 22, onSelect }) {
  return (
    <span className="rating-stars">
      {Array.from({ length: max }, (_, index) => {
        const star = index + 1;
        const className = star <= value ? "rating-stars__star rating-stars__star--on" : "rating-stars__star";
        if (onSelect) {
          return (
            <button
              key={star}
              type="button"
              className="rating-stars__button"
              aria-label={`${star} stars`}
              onClick={() => onSelect(star)}
            >
              <StarIcon size={size} className={className} />
            </button>
          );
        }
        return <StarIcon key={star} size={size} className={className} />;
      })}
    </span>
  );
}

export default RatingStars;
