import { Link } from "react-router-dom";
import "./PromoGrid.css";

function PromoCard({ title, subtitle, badge, image, genre, className }) {
  return (
    <Link
      to={`/catalog?genre=${encodeURIComponent(genre)}`}
      className={`promo-card ${className}`}
      style={{ backgroundImage: `url(${image})` }}
    >
      <h3 className="promo-card__title">{title}</h3>
      {subtitle && <p className="promo-card__subtitle">{subtitle}</p>}
      {badge && <span className="promo-card__badge">{badge}</span>}
    </Link>
  );
}

function PromoGrid({ promos, clipsCount }) {
  const { main, counter, small, wide } = promos;

  return (
    <section className="promo-grid">
      <PromoCard {...main} className="promo-card--main" />
      <Link to="/catalog" className="promo-card promo-card--counter">
        <span className="promo-card__count">{clipsCount} clips</span>
        <h3 className="promo-card__title">{counter.title}</h3>
      </Link>
      <PromoCard {...small} className="promo-card--small" />
      <PromoCard {...wide} className="promo-card--wide" />
    </section>
  );
}

export default PromoGrid;
