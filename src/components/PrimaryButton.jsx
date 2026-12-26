import { Link } from "react-router-dom";
import "./PrimaryButton.css";

function PrimaryButton({ children, variant = "outline", to, href, type = "button", onClick }) {
  const className = `button button--${variant}`;

  if (to) {
    return (
      <Link to={to} className={className}>
        {children}
      </Link>
    );
  }

  if (href) {
    return (
      <a href={href} className={className} target="_blank" rel="noreferrer">
        {children}
      </a>
    );
  }

  return (
    <button type={type} className={className} onClick={onClick}>
      {children}
    </button>
  );
}

export default PrimaryButton;
