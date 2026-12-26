import { useState } from "react";
import ClipCard from "./ClipCard";
import PrimaryButton from "./PrimaryButton";
import "./YouMayLike.css";

const STEP = 3;

function YouMayLike({ clips }) {
  const [visibleCount, setVisibleCount] = useState(STEP);

  const visibleClips = clips.slice(0, visibleCount);
  const hasMore = visibleCount < clips.length;

  return (
    <section className="you-may-like">
      <div className="you-may-like__head">
        <h2 className="section-title">You may like</h2>
        <span className="you-may-like__counter">
          {visibleClips.length} / {clips.length}
        </span>
      </div>
      <div className="you-may-like__grid">
        {visibleClips.map((clip) => (
          <ClipCard key={clip.id} clip={clip} size="small" />
        ))}
      </div>
      <div className="you-may-like__more">
        {hasMore ? (
          <PrimaryButton variant="filled" onClick={() => setVisibleCount(visibleCount + STEP)}>
            View more
          </PrimaryButton>
        ) : (
          <PrimaryButton onClick={() => setVisibleCount(STEP)}>Show less</PrimaryButton>
        )}
      </div>
    </section>
  );
}

export default YouMayLike;
