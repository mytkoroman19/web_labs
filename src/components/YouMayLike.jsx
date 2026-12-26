import ClipCard from "./ClipCard";
import Pager from "./Pager";
import { ChevronLeftIcon, ChevronRightIcon } from "./Icons";
import "./YouMayLike.css";

function YouMayLike({ clips }) {
  return (
    <section className="you-may-like">
      <div className="you-may-like__head">
        <h2 className="section-title">You may like</h2>
        <div className="you-may-like__controls">
          <button type="button" className="you-may-like__arrow" aria-label="Previous">
            <ChevronLeftIcon size={14} />
          </button>
          <Pager count={3} />
          <button type="button" className="you-may-like__arrow" aria-label="Next">
            <ChevronRightIcon size={14} />
          </button>
        </div>
      </div>
      <div className="you-may-like__grid">
        {clips.map((clip) => (
          <ClipCard key={clip.id} clip={clip} size="small" />
        ))}
      </div>
    </section>
  );
}

export default YouMayLike;
