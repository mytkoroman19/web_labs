import Logo from "./Logo";
import SocialLinks from "./SocialLinks";
import "./Footer.css";

function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__inner">
        <Logo />
        <p className="footer__text">
          Music is a popular
          <br />
          way to express feelings at a particular time, place and in a specific context, especially in
          <br />
          videos, concerts, playlists, lifestyle and dance.
        </p>
        <div className="footer__socials">
          <SocialLinks names={["youtube", "twitter", "linkedin", "pinterest"]} colored />
        </div>
        <p className="footer__copyright">© MusicClips all rights reserved</p>
      </div>
    </footer>
  );
}

export default Footer;
