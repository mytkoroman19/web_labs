import "./Input.css";

function Input({ label, wide = false, ...rest }) {
  return (
    <label className="input">
      {label && <span className="input__label">{label}</span>}
      <input className={wide ? "input__field input__field--wide" : "input__field"} {...rest} />
    </label>
  );
}

export default Input;
