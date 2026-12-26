import Hero from "../components/Hero";
import PromoGrid from "../components/PromoGrid";
import GenreCarousel from "../components/GenreCarousel";
import YouMayLike from "../components/YouMayLike";
import { useClips } from "../context/ClipsContext";
import { genres, promos } from "../data/home";
import "./Home.css";

function Home() {
  const { clips } = useClips();
  const recommended = [...clips].sort((a, b) => b.rating - a.rating || b.views - a.views);

  return (
    <div className="home">
      <div className="container">
        <Hero />
        <div className="home__content">
          <PromoGrid promos={promos} clipsCount={clips.length} />
          <GenreCarousel genres={genres} />
          <YouMayLike clips={recommended} />
        </div>
      </div>
    </div>
  );
}

export default Home;
