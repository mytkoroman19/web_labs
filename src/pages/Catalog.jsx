import { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import FilterBar from "../components/FilterBar";
import ClipCard from "../components/ClipCard";
import Input from "../components/Input";
import Loader from "../components/Loader";
import ErrorMessage from "../components/ErrorMessage";
import PrimaryButton from "../components/PrimaryButton";
import { getClips, getErrorMessage, getFilterOptions, isRequestCanceled } from "../api/clipsApi";
import { emptyFilters, fromSearchParams, searchClips, toQueryParams } from "../utils/filterClips";
import "./Catalog.css";

function Catalog() {
  const [searchParams, setSearchParams] = useSearchParams();
  const queryString = searchParams.toString();
  const filters = useMemo(() => fromSearchParams(new URLSearchParams(queryString)), [queryString]);

  const [draft, setDraft] = useState(filters);
  const [search, setSearch] = useState("");
  const [clips, setClips] = useState([]);
  const [options, setOptions] = useState({ artists: [], genres: [] });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [reloadKey, setReloadKey] = useState(0);

  useEffect(() => {
    setDraft(filters);
  }, [filters]);

  useEffect(() => {
    const controller = new AbortController();
    getFilterOptions(controller.signal)
      .then(setOptions)
      .catch(() => {});
    return () => controller.abort();
  }, []);

  useEffect(() => {
    const controller = new AbortController();
    setLoading(true);
    setError("");

    getClips(toQueryParams(filters), controller.signal)
      .then((data) => {
        setClips(data);
        setLoading(false);
      })
      .catch((err) => {
        if (isRequestCanceled(err)) return;
        setError(getErrorMessage(err));
        setLoading(false);
      });

    return () => controller.abort();
  }, [filters, reloadKey]);

  const visibleClips = searchClips(clips, search);

  const handleChange = (name, value) => {
    setDraft((current) => ({ ...current, [name]: value }));
  };

  const handleApply = () => {
    setSearchParams(toQueryParams(draft));
  };

  const handleReset = () => {
    setDraft(emptyFilters);
    setSearch("");
    setSearchParams({});
  };

  const renderContent = () => {
    if (loading) return <Loader text="Loading clips from the server..." />;
    if (error) return <ErrorMessage message={error} onRetry={() => setReloadKey((key) => key + 1)} />;

    if (visibleClips.length === 0) {
      return (
        <div className="catalog__empty">
          <p className="catalog__empty-title">Nothing found</p>
          <p className="catalog__empty-text">Try to change the filters or the search text.</p>
          <PrimaryButton variant="filled" onClick={handleReset}>
            Reset filters
          </PrimaryButton>
        </div>
      );
    }

    return (
      <div className="catalog__grid">
        {visibleClips.map((clip, index) => (
          <ClipCard key={clip.id} clip={clip} highlighted={index === 0} />
        ))}
      </div>
    );
  };

  return (
    <div className="catalog">
      <div className="container">
        <FilterBar
          artists={options.artists}
          genres={options.genres}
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
          <span className="catalog__count">{loading ? "Loading..." : `Found: ${visibleClips.length}`}</span>
        </div>

        {renderContent()}
      </div>
    </div>
  );
}

export default Catalog;
