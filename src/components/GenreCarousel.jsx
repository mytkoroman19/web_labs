import { Link } from "react-router-dom";
import { ChevronLeftIcon, ChevronRightIcon } from "./Icons";
import Pager from "./Pager";
import "./GenreCarousel.css";

function GenreCarousel({ genres }) {
  return (
    <section className="genre-carousel">
      <div className="genre-carousel__row">
        <button type="button" className="genre-carousel__arrow" aria-label="Previous">
          <ChevronLeftIcon />
        </button>
        <ul className="genre-carousel__list">
          {genres.map((genre) => (
            <li key={genre.id}>
              <Link
                to={`/catalog?genre=${encodeURIComponent(genre.title)}`}
                className="genre-carousel__item"
              >
                <img className="genre-carousel__image" src={genre.image} alt={genre.title} />
                <span className="genre-carousel__title">{genre.title}</span>
              </Link>
            </li>
          ))}
        </ul>
        <button type="button" className="genre-carousel__arrow" aria-label="Next">
          <ChevronRightIcon />
        </button>
      </div>
      <Pager count={4} />
    </section>
  );
}

export default GenreCarousel;
