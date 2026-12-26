import { useEffect, useState } from "react";
import Hero from "../components/Hero";
import PromoGrid from "../components/PromoGrid";
import GenreCarousel from "../components/GenreCarousel";
import YouMayLike from "../components/YouMayLike";
import Loader from "../components/Loader";
import ErrorMessage from "../components/ErrorMessage";
import { getClips, getErrorMessage, isRequestCanceled } from "../api/clipsApi";
import { genres, promos } from "../data/home";
import "./Home.css";

function Home() {
  const [clips, setClips] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [reloadKey, setReloadKey] = useState(0);

  useEffect(() => {
    const controller = new AbortController();
    setLoading(true);
    setError("");

    getClips({}, controller.signal)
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
  }, [reloadKey]);

  const recommended = [...clips].sort((a, b) => b.rating - a.rating || b.views - a.views);

  const renderRecommended = () => {
    if (loading) return <Loader text="Loading recommendations..." />;
    if (error) return <ErrorMessage message={error} onRetry={() => setReloadKey((key) => key + 1)} />;
    return <YouMayLike clips={recommended} />;
  };

  return (
    <div className="home">
      <div className="container">
        <Hero />
        <div className="home__content">
          <PromoGrid promos={promos} clipsCount={loading ? "..." : clips.length} />
          <GenreCarousel genres={genres} />
          {renderRecommended()}
        </div>
      </div>
    </div>
  );
}

export default Home;
