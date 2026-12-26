import { Link } from "react-router-dom";
import logo from "../assets/logo.svg";
import "./Logo.css";

function Logo({ withText = true }) {
  return (
    <Link to="/" className="logo">
      <img className="logo__icon" src={logo} alt="" />
      {withText && <span className="logo__text">MusicClips</span>}
    </Link>
  );
}

export default Logo;
