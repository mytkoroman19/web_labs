import PrimaryButton from "./PrimaryButton";
import Select from "./Select";
import Input from "./Input";
import RatingStars from "./RatingStars";
import "./FilterBar.css";

function FilterBar({ artists }) {
  const artistOptions = [
    { value: "", label: "All artists" },
    ...artists.map((artist) => ({ value: artist, label: artist })),
  ];

  return (
    <form className="filter-bar" onSubmit={(event) => event.preventDefault()}>
      <Select label="Artist" options={artistOptions} defaultValue="" />

      <div className="filter-bar__range">
        <Input label="Views (Min)" type="number" placeholder="0" min="0" />
        <span className="filter-bar__dash" />
        <Input label="Views (Max)" type="number" placeholder="0000" min="0" />
      </div>

      <div className="filter-bar__rating">
        <span className="filter-bar__label">Rating</span>
        <label className="filter-bar__stars">
          <input type="checkbox" className="filter-bar__checkbox" />
          <RatingStars value={4} />
        </label>
      </div>

      <div className="filter-bar__apply">
        <PrimaryButton type="submit">Apply</PrimaryButton>
      </div>
    </form>
  );
}

export default FilterBar;
