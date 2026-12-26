import Tile from "./Tile";
import PrimaryButton from "./PrimaryButton";
import "./TilesSection.css";

function TilesSection({ clips }) {
  const popular = [...clips].sort((a, b) => b.views - a.views).slice(0, 3);

  return (
    <section className="tiles-section">
      <div className="container">
        <div className="tiles-section__grid">
          {popular.map((clip) => (
            <Tile
              key={clip.id}
              image={clip.image}
              song={clip.song}
              artist={clip.artist}
              views={clip.views}
              duration={clip.duration}
            />
          ))}
        </div>
        <div className="tiles-section__actions">
          <PrimaryButton>View more</PrimaryButton>
        </div>
      </div>
    </section>
  );
}

export default TilesSection;
