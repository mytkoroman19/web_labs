import { NavLink } from "react-router-dom";
import { ChevronDownIcon } from "./Icons";
import "./Navigation.css";

const links = [
  { title: "Home", to: "/" },
  { title: "Catalog", to: "/catalog", dropdown: true },
  { title: "Blog", to: "/blog" },
  { title: "Contact", to: "/contact" },
];

function Navigation({ showDropdown = false }) {
  return (
    <nav className="navigation">
      {links.map((link) => (
        <NavLink
          key={link.title}
          to={link.to}
          end={link.to === "/"}
          className={({ isActive }) =>
            isActive ? "navigation__link navigation__link--active" : "navigation__link"
          }
        >
          {link.title}
          {showDropdown && link.dropdown && <ChevronDownIcon />}
        </NavLink>
      ))}
    </nav>
  );
}

export default Navigation;
