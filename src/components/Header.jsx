import { Link, useLocation } from "react-router-dom";
import Logo from "./Logo";
import Navigation from "./Navigation";
import SocialLinks from "./SocialLinks";
import { useSelector } from "react-redux";
import { BagIcon, HeartIcon, SearchIcon, UserIcon } from "./Icons";
import { useClips } from "../context/ClipsContext";
import { selectCartCount } from "../redux/selectors";
import "./Header.css";

function Header() {
  const { pathname } = useLocation();
  const { playlist } = useClips();
  const cartCount = useSelector(selectCartCount);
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
            <HeartIcon />
            {playlist.length > 0 && <span className="header__badge">{playlist.length}</span>}
          </span>
          <Link to="/cart" className="header__action" aria-label="Shopping cart" title="Cart">
            <BagIcon />
            {cartCount > 0 && <span className="header__badge">{cartCount}</span>}
          </Link>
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
