import { Link, useLocation } from "react-router-dom";
import Logo from "./Logo";
import Navigation from "./Navigation";
import SocialLinks from "./SocialLinks";
import { BagIcon, SearchIcon, UserIcon } from "./Icons";
import { useClips } from "../context/ClipsContext";
import "./Header.css";

function Header() {
  const { pathname } = useLocation();
  const { playlist } = useClips();
  const isHome = pathname === "/";

  return (
    <header className={isHome ? "header header--home" : "header"}>
      <div className="container header__top">
        <Logo withText={isHome} />
        {isHome ? (
          <SocialLinks names={["instagram", "twitter", "facebook"]} />
        ) : (
          <Navigation />
        )}
        <div className="header__actions">
          <Link to="/catalog" className="header__action" aria-label="Search in catalog">
            <SearchIcon />
          </Link>
          {!isHome && (
            <button type="button" className="header__action" aria-label="Profile">
              <UserIcon />
            </button>
          )}
          <span className="header__action" title="Playlist">
            <BagIcon />
            {playlist.length > 0 && <span className="header__badge">{playlist.length}</span>}
          </span>
        </div>
      </div>
      {isHome && (
        <div className="container header__bottom">
          <Navigation showDropdown />
        </div>
      )}
    </header>
  );
}

export default Header;
