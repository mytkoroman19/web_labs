import heroImage from "../assets/hero.svg";
import PrimaryButton from "./PrimaryButton";
import "./Hero.css";

function Hero() {
  return (
    <section className="hero" style={{ backgroundImage: `url(${heroImage})` }}>
      <div className="hero__content">
        <h1 className="hero__title">
          Feel the Rhythm
          <br />& Watch the Hits
        </h1>
        <p className="hero__text">
          The most popular music videos of the world's top artists in one place. Choose a genre, compare
          the views and find your next favourite clip.
        </p>
        <PrimaryButton to="/catalog" variant="ghost">
          Show More
        </PrimaryButton>
      </div>
    </section>
  );
}

export default Hero;
