import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import PrimaryButton from "../components/PrimaryButton";
import Select from "../components/Select";
import RatingStars from "../components/RatingStars";
import ClipCard from "../components/ClipCard";
import Loader from "../components/Loader";
import ErrorMessage from "../components/ErrorMessage";
import { useClips } from "../context/ClipsContext";
import { getClipById, getClips, getErrorMessage, isNotFound, isRequestCanceled } from "../api/clipsApi";
import { formatDuration, formatPrice, formatViews } from "../utils/format";
import { addToCart } from "../redux/actions";
import { selectClipQuantity, selectVariantQuantity } from "../redux/selectors";
import { DEFAULT_QUALITY, QUALITIES, priceForQuality } from "../utils/quality";
import "./ClipPage.css";

const qualityOptions = QUALITIES.map(({ value, label }) => ({ value, label }));

const subtitlesOptions = [
  { value: "off", label: "Off" },
  { value: "en", label: "English" },
  { value: "uk", label: "Ukrainian" },
];

function ClipPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { isInPlaylist, togglePlaylist } = useClips();
  const dispatch = useDispatch();
  const [quality, setQuality] = useState(DEFAULT_QUALITY);
  const inCartVariant = useSelector(selectVariantQuantity(Number(id), quality));
  const inCartTotal = useSelector(selectClipQuantity(Number(id)));
  const [subtitles, setSubtitles] = useState("off");
  const [clip, setClip] = useState(null);
  const [similar, setSimilar] = useState([]);
  const [status, setStatus] = useState("loading");
  const [error, setError] = useState("");
  const [reloadKey, setReloadKey] = useState(0);

  useEffect(() => {
    const controller = new AbortController();

    const load = async () => {
      setStatus("loading");
      setSimilar([]);
      try {
        const data = await getClipById(id, controller.signal);
        setClip(data);
        setStatus("ready");
        const sameGenre = await getClips({ genre: data.genre }, controller.signal);
        setSimilar(sameGenre.filter((item) => item.id !== data.id).slice(0, 3));
      } catch (err) {
        if (isRequestCanceled(err)) return;
        if (isNotFound(err)) {
          setStatus("not-found");
        } else {
          setError(getErrorMessage(err));
          setStatus((current) => (current === "ready" ? current : "error"));
        }
      }
    };

    load();
    return () => controller.abort();
  }, [id, reloadKey]);

  if (status === "loading") {
    return <Loader text="Loading clip..." />;
  }

  if (status === "error") {
    return (
      <div className="container">
        <ErrorMessage message={error} onRetry={() => setReloadKey((key) => key + 1)} />
      </div>
    );
  }

  if (status === "not-found") {
    return (
      <section className="clip-page clip-page--empty">
        <h1 className="clip-page__title">Clip not found</h1>
        <p className="clip-page__text">There is no clip with id {id} in the catalog.</p>
        <PrimaryButton to="/catalog" variant="filled">
          Back to catalog
        </PrimaryButton>
      </section>
    );
  }

  const inPlaylist = isInPlaylist(clip.id);
  const youtubeUrl = `https://www.youtube.com/results?search_query=${encodeURIComponent(`${clip.artist} ${clip.song}`)}`;

  return (
    <div className="clip-page">
      <div className="container">
        <nav className="clip-page__breadcrumbs">
          <Link to="/">Home</Link>
          <span>/</span>
          <Link to="/catalog">Catalog</Link>
          <span>/</span>
          <span className="clip-page__current">{clip.song}</span>
        </nav>

        <section className="clip-page__main">
          <img className="clip-page__image" src={clip.image} alt={`${clip.artist} - ${clip.song}`} />

          <div className="clip-page__info">
            <div className="clip-page__tags">
              <Link to={`/catalog?genre=${encodeURIComponent(clip.genre)}`} className="clip-page__tag">
                {clip.genre}
              </Link>
              <span className="clip-page__tag clip-page__tag--light">{clip.year}</span>
            </div>

            <h1 className="clip-page__title">{clip.song}</h1>
            <p className="clip-page__artist">{clip.artist}</p>

            <div className="clip-page__rating">
              <RatingStars value={clip.rating} size={18} />
              <span>{clip.rating}.0</span>
            </div>

            <ul className="clip-page__stats">
              <li>
                <strong>{formatViews(clip.views)}</strong>
                <span>views</span>
              </li>
              <li>
                <strong>{formatDuration(clip.duration)}</strong>
                <span>duration</span>
              </li>
              <li>
                <strong>{clip.year}</strong>
                <span>release</span>
              </li>

            </ul>

            <p className="clip-page__text">{clip.description}</p>
            <p className="clip-page__text">{clip.about}</p>

            <div className="clip-page__options">
              <Select
                label="Quality"
                options={qualityOptions}
                value={quality}
                onChange={(event) => setQuality(event.target.value)}
              />
              <Select
                label="Subtitles"
                options={subtitlesOptions}
                value={subtitles}
                onChange={(event) => setSubtitles(event.target.value)}
              />
            </div>

            <div className="clip-page__buy">
              <div className="clip-page__price">
                <strong>{formatPrice(priceForQuality(clip.price, quality))}</strong>
                <span>{quality} licence</span>
              </div>
              <PrimaryButton variant="filled" onClick={() => dispatch(addToCart(clip, quality))}>
                Add to cart
              </PrimaryButton>
              {inCartTotal > 0 && (
                <Link to="/cart" className="clip-page__in-cart">
                  In cart: {inCartVariant} in {quality}
                  {inCartTotal > inCartVariant && ` (${inCartTotal} total)`} · Go to cart
                </Link>
              )}
            </div>

            <div className="clip-page__actions">
              <PrimaryButton onClick={() => navigate(-1)}>Go back</PrimaryButton>
              <PrimaryButton variant={inPlaylist ? "filled" : "outline"} onClick={() => togglePlaylist(clip.id)}>
                {inPlaylist ? "Remove from playlist" : "Add to playlist"}
              </PrimaryButton>
              <PrimaryButton href={youtubeUrl}>
                Watch in {quality}
              </PrimaryButton>
            </div>
          </div>
        </section>

        {similar.length > 0 && (
          <section className="clip-page__similar">
            <h2 className="section-title">More {clip.genre} clips</h2>
            <div className="clip-page__similar-grid">
              {similar.map((item) => (
                <ClipCard key={item.id} clip={item} size="small" />
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}

export default ClipPage;
