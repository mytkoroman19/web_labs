import PrimaryButton from "../components/PrimaryButton";
import "./ComingSoon.css";

function ComingSoon() {
  return (
    <section className="coming-soon">
      <h1 className="coming-soon__title">Coming soon</h1>
      <p className="coming-soon__text">This page is under construction. Check out our clips catalog for now.</p>
      <PrimaryButton to="/catalog" variant="filled">
        Open catalog
      </PrimaryButton>
    </section>
  );
}

export default ComingSoon;
