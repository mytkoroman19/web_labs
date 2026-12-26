import heroImage from "../assets/hero.jpg";
import "./Hero.css";

function Hero() {
  return (
    <section className="hero">
      <div className="container hero__inner">
        <img className="hero__image" src={heroImage} alt="Equalizer" />
        <div className="hero__content">
          <h1 className="hero__title">Music clips for every mood</h1>
          <p className="hero__text">
            Discover the most popular music videos of the world's top artists.
            Browse our catalog, compare views and duration, and pick the clips
            you want to add to your collection.
          </p>
        </div>
      </div>
    </section>
  );
}

export default Hero;
