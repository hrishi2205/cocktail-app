import { socials } from "../../constants/index.js";

const Footer = () => {
  return (
    <footer id="footer">
      <div className="container">
        <div className="left">
          <div className="flex items-center justify-center md:justify-start gap-2">
            <span className="credit">Developed by Hrishi</span>
          </div>
          <p className="opacity-70 text-sm">
            © {new Date().getFullYear()} The Gilded Glass
          </p>
        </div>
        <div className="right socials">
          {socials.map((s) => (
            <a
              key={s.name}
              href={s.url}
              aria-label={s.name}
              target="_blank"
              rel="noreferrer"
            >
              <img src={s.icon} alt={s.name} />
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
};

export default Footer;
