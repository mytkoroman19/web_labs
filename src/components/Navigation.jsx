import "./Navigation.css";

const links = [
  { title: "Home", href: "/" },
  { title: "Catalog", href: "/catalog" },
  { title: "Cart", href: "/cart" },
];

function Navigation({ active }) {
  return (
    <nav className="navigation">
      {links.map((link) => (
        <a
          key={link.title}
          href={link.href}
          className={
            link.title === active
              ? "navigation__link navigation__link--active"
              : "navigation__link"
          }
        >
          {link.title}
        </a>
      ))}
    </nav>
  );
}

export default Navigation;
