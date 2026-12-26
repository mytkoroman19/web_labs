import logo from "../assets/logo.svg";
import Navigation from "./Navigation";
import "./Header.css";

function Header() {
  return (
    <header className="header">
      <div className="container header__inner">
        <a href="/" className="header__logo">
          <img src={logo} alt="MusicClips" />
        </a>
        <Navigation active="Home" />
      </div>
    </header>
  );
}

export default Header;
