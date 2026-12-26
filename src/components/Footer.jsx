import logo from "../assets/logo.svg";
import "./Footer.css";

const socials = [
  { title: "Facebook", short: "f", url: "https://www.facebook.com", color: "#3b5998" },
  { title: "Twitter", short: "t", url: "https://twitter.com", color: "#1da1f2" },
  { title: "LinkedIn", short: "in", url: "https://www.linkedin.com", color: "#0a66c2" },
  { title: "Google", short: "G", url: "https://www.google.com", color: "#db4437" },
];

function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__inner">
        <div className="footer__branding">
          <h4 className="footer__title">MusicClips</h4>
          <p className="footer__text">
            The best music clips in one place. Watch, compare and enjoy.
          </p>
        </div>

        <a href="/" className="footer__logo">
          <img src={logo} alt="MusicClips" />
        </a>

        <ul className="footer__socials">
          {socials.map((social) => (
            <li key={social.title}>
              <a
                href={social.url}
                className="footer__social"
                style={{ backgroundColor: social.color }}
                title={social.title}
                target="_blank"
                rel="noreferrer"
              >
                {social.short}
              </a>
            </li>
          ))}
        </ul>
      </div>

      <div className="container">
        <p className="footer__copyright">
          2026 MusicClips © Copyright all rights reserved
        </p>
      </div>
    </footer>
  );
}

export default Footer;
