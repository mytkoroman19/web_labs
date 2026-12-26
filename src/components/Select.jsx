import { ChevronDownIcon } from "./Icons";
import "./Select.css";

function Select({ label, options, ...rest }) {
  return (
    <label className="select">
      {label && <span className="select__label">{label}</span>}
      <span className="select__control">
        <select className="select__field" {...rest}>
          {options.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
        <ChevronDownIcon />
      </span>
    </label>
  );
}

export default Select;
