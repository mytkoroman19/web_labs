import { useState } from "react";
import { useSearchParams } from "react-router-dom";
import FilterBar from "../components/FilterBar";
import ClipCard from "../components/ClipCard";
import Input from "../components/Input";
import PrimaryButton from "../components/PrimaryButton";
import { useClips } from "../context/ClipsContext";
import { emptyFilters, filterClips, uniqueValues } from "../utils/filterClips";
import "./Catalog.css";

function Catalog() {
  const { clips } = useClips();
  const [searchParams] = useSearchParams();
  const startFilters = { ...emptyFilters, genre: searchParams.get("genre") || "" };

  const [draft, setDraft] = useState(startFilters);
  const [filters, setFilters] = useState(startFilters);
  const [search, setSearch] = useState("");

  const visibleClips = filterClips(clips, filters, search);

  const handleChange = (name, value) => {
    setDraft((current) => ({ ...current, [name]: value }));
  };

  const handleApply = () => {
    setFilters(draft);
  };

  const handleReset = () => {
    setDraft(emptyFilters);
    setFilters(emptyFilters);
    setSearch("");
  };

  return (
    <div className="catalog">
      <div className="container">
        <FilterBar
          artists={uniqueValues(clips, "artist")}
          genres={uniqueValues(clips, "genre")}
          values={draft}
          onChange={handleChange}
          onApply={handleApply}
          onReset={handleReset}
        />

        <div className="catalog__toolbar">
          <Input
            wide
            type="search"
            placeholder="Search by song, artist, genre, year..."
            aria-label="Search clips"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
          />
          <span className="catalog__count">
            Found: {visibleClips.length} of {clips.length}
          </span>
        </div>

        {visibleClips.length > 0 ? (
          <div className="catalog__grid">
            {visibleClips.map((clip, index) => (
              <ClipCard key={clip.id} clip={clip} highlighted={index === 0} />
            ))}
          </div>
        ) : (
          <div className="catalog__empty">
            <p className="catalog__empty-title">Nothing found</p>
            <p className="catalog__empty-text">Try to change the filters or the search text.</p>
            <PrimaryButton variant="filled" onClick={handleReset}>
              Reset filters
            </PrimaryButton>
          </div>
        )}
      </div>
    </div>
  );
}

export default Catalog;
