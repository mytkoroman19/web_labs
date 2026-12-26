import Hero from "../components/Hero";
import TilesSection from "../components/TilesSection";
import clips from "../data/clips";

function Home() {
  return (
    <>
      <Hero />
      <TilesSection clips={clips} />
    </>
  );
}

export default Home;
