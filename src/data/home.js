import promoRock from "../assets/promo-rock.svg";
import promoPop from "../assets/promo-pop.svg";
import promoHipHop from "../assets/promo-hiphop.svg";
import genreRock from "../assets/genre-rock.svg";
import genrePop from "../assets/genre-pop.svg";
import genreHipHop from "../assets/genre-hiphop.svg";
import genreElectronic from "../assets/genre-electronic.svg";

export const promos = {
  main: {
    title: "Rock Collection",
    subtitle: "Hits 2026",
    badge: "Popular",
    genre: "Rock",
    image: promoRock,
  },
  counter: {
    title: "Top Charts",
  },
  small: {
    title: "Pop",
    badge: "New",
    genre: "Pop",
    image: promoPop,
  },
  wide: {
    title: "Hip-Hop Beats",
    badge: "New",
    genre: "Hip-Hop",
    image: promoHipHop,
  },
};

export const genres = [
  { id: 1, title: "Rock", image: genreRock },
  { id: 2, title: "Pop", image: genrePop },
  { id: 3, title: "Hip-Hop", image: genreHipHop },
  { id: 4, title: "Electronic", image: genreElectronic },
];
