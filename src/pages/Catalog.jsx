import FilterBar from "../components/FilterBar";
import ClipCard from "../components/ClipCard";
import clips from "../data/clips";
import "./Catalog.css";

function Catalog() {
  const artists = [...new Set(clips.map((clip) => clip.artist))].sort();

  return (
    <div className="catalog">
      <div className="container">
        <FilterBar artists={artists} />
        <div className="catalog__grid">
          {clips.map((clip, index) => (
            <ClipCard key={clip.id} clip={clip} highlighted={index === 0} />
          ))}
        </div>
      </div>
    </div>
  );
}

export default Catalog;
