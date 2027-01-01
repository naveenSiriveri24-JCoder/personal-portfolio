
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
          <h2>Naveen<span>JCoder.</span></h2>
          <p>
            Building modern web experiences with passion,
            creativity and clean code.
          </p>
        </div>

        <div className="footer-socials">

          <a
            href="https://github.com/naveenSiriveri24-JCoder"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
          >
            <FaGithub />
          </a>

          <a
            href="https://www.linkedin.com/in/naveen-siriveri-457a8631b"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
          >
            <FaLinkedinIn />
          </a>

          <a
            href="https://mail.google.com/mail/?view=cm&fs=1&to=naveensiriveri.24@gmail.com"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Send Email"
          >
            <FaEnvelope />
          </a>

        </div>

      </div>

      <div className="footer-bottom">

        <p>
          © {currentYear} Naveen Siriveri's Portfolio. All rights reserved.
        </p>

        <p className="footer-credit">
          Made with <FaHeart /> and React
        </p>

      </div>

    </footer>
  );
}

export default Footer;
