import PrimaryButton from "./PrimaryButton";
import Select from "./Select";
import Input from "./Input";
import RatingStars from "./RatingStars";
import "./FilterBar.css";

function toOptions(values, allLabel) {
  return [{ value: "", label: allLabel }, ...values.map((value) => ({ value, label: value }))];
}

function FilterBar({ artists, genres, values, onChange, onApply, onReset }) {
  const handleSubmit = (event) => {
    event.preventDefault();
    onApply();
  };

  return (
    <form className="filter-bar" onSubmit={handleSubmit}>
      <Select
        label="Artist"
        options={toOptions(artists, "All artists")}
        value={values.artist}
        onChange={(event) => onChange("artist", event.target.value)}
      />

      <Select
        label="Genre"
        options={toOptions(genres, "All genres")}
        value={values.genre}
        onChange={(event) => onChange("genre", event.target.value)}
      />

      <div className="filter-bar__range">
        <Input
          label="Views, M (Min)"
          type="number"
          min="0"
          placeholder="0"
          value={values.minViews}
          onChange={(event) => onChange("minViews", event.target.value)}
        />
        <span className="filter-bar__dash" />
        <Input
          label="Views, M (Max)"
          type="number"
          min="0"
          placeholder="7000"
          value={values.maxViews}
          onChange={(event) => onChange("maxViews", event.target.value)}
        />
      </div>

      <div className="filter-bar__rating">
        <span className="filter-bar__label">Rating (from)</span>
        <div className="filter-bar__stars">
          <input
            type="checkbox"
            className="filter-bar__checkbox"
            aria-label="Filter by rating"
            checked={values.ratingEnabled}
            onChange={(event) => onChange("ratingEnabled", event.target.checked)}
          />
          <RatingStars
            value={values.rating}
            onSelect={(star) => {
              onChange("rating", star);
              onChange("ratingEnabled", true);
            }}
          />
        </div>
      </div>

      <div className="filter-bar__actions">
        <PrimaryButton variant="text" onClick={onReset}>
          Reset
        </PrimaryButton>
        <PrimaryButton type="submit">Apply</PrimaryButton>
      </div>
    </form>
  );
}

export default FilterBar;
