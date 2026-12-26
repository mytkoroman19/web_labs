import "./Loader.css";

function Loader({ text = "Loading..." }) {
  return (
    <div className="loader" role="status" aria-live="polite">
      <span className="loader__spinner" />
      <span className="loader__text">{text}</span>
    </div>
  );
}

export default Loader;
