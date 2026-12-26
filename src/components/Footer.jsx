
import {
  FaGithub,
  FaLinkedinIn,
  FaEnvelope,
  FaHeart,
  FaArrowUp
} from "react-icons/fa";

import "../styles/Footer.css";

function Footer() {
  const currentYear = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  };

  return (
    <footer className="footer">

      <div className="footer-container">

        <div className="footer-brand">
          <h2>Your<span>Portfolio.</span></h2>
          <p>
            Building modern web experiences with passion,
            creativity and clean code.
          </p>
        </div>

        <div className="footer-socials">

          <a
            href="https://github.com/your-username"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
          >
            <FaGithub />
          </a>

          <a
            href="https://linkedin.com/in/your-username"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
          >
            <FaLinkedinIn />
          </a>

          <a
            href="mailto:your-email@gmail.com"
            aria-label="Email"
          >
            <FaEnvelope />
          </a>

        </div>

      </div>

      <div className="footer-bottom">

        <p>
          © {currentYear} Your Name. All rights reserved.
        </p>

        <p className="footer-credit">
          Made with <FaHeart /> and React
        </p>

      </div>

      <button
        className="footer-top-btn"
        onClick={scrollToTop}
        aria-label="Scroll to top"
      >
        <FaArrowUp />
      </button>

    </footer>
  );
}

export default Footer;
