import {
  FacebookIcon,
  InstagramIcon,
  LinkedinIcon,
  PinterestIcon,
  TwitterIcon,
  YoutubeIcon,
} from "./Icons";
import "./SocialLinks.css";

const socials = {
  instagram: { title: "Instagram", url: "https://www.instagram.com", Icon: InstagramIcon, color: "#1f1f1f" },
  twitter: { title: "Twitter", url: "https://twitter.com", Icon: TwitterIcon, color: "#1da1f2" },
  facebook: { title: "Facebook", url: "https://www.facebook.com", Icon: FacebookIcon, color: "#1f1f1f" },
  youtube: { title: "YouTube", url: "https://www.youtube.com", Icon: YoutubeIcon, color: "#e62117" },
  linkedin: { title: "LinkedIn", url: "https://www.linkedin.com", Icon: LinkedinIcon, color: "#0a66c2" },
  pinterest: { title: "Pinterest", url: "https://www.pinterest.com", Icon: PinterestIcon, color: "#e60023" },
};

function SocialLinks({ names, colored = false }) {
  return (
    <ul className="social-links">
      {names.map((name) => {
        const { title, url, Icon, color } = socials[name];
        return (
          <li key={name}>
            <a
              href={url}
              className="social-links__link"
              style={colored ? { color } : undefined}
              title={title}
              target="_blank"
              rel="noreferrer"
            >
              <Icon />
            </a>
          </li>
        );
      })}
    </ul>
  );
}

export default SocialLinks;
