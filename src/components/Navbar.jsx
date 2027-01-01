
import { useState } from "react";

import {
  FaGithub,
  FaLinkedin,
  FaBars,
  FaXmark
} from "react-icons/fa6";

import "../styles/Navbar.css";

function Navbar() {
  const [activeSection, setActiveSection] = useState("");
  const [menuOpen, setMenuOpen] = useState(false);

  const navItems = [
    { name: "Home", id: "home" },
    { name: "About", id: "about" },
    { name: "Experience", id: "experience" },
    { name: "Skills", id: "skills" },
    { name: "Projects", id: "projects" },
    { name: "Contact", id: "contact" }
  ];

  // Smooth navigation on click
  const handleNavigation = (id) => {
    document.getElementById(id)?.scrollIntoView({
      behavior: "smooth",
      block: "start"
    });

    // Update active button only on click
    setActiveSection(id);

    // Close mobile menu
    setMenuOpen(false);
  };

  return (
    <nav className="navbar">

      {/* Logo */}
      <div
        className="nav-logo"
        onClick={() => handleNavigation("home")}
      >
        <h2>NaveenJCoder.</h2>
      </div>

      {/* Navigation Links */}
      <ul className={`nav-links ${menuOpen ? "open" : ""}`}>
        {navItems.map((item) => (
          <li key={item.id}>
            <button
              className={
                activeSection === item.id ? "active" : ""
              }
              onClick={() => handleNavigation(item.id)}
            >
              {item.name}
            </button>
          </li>
        ))}
      </ul>

      {/* Social Links */}
      <div className="nav-socials">

        <a
          href="https://github.com/naveenSiriveri24-JCoder"
          target="_blank"
          rel="noreferrer"
          aria-label="GitHub"
        >
          <FaGithub />
        </a>

        <a
          href="https://www.linkedin.com/in/naveen-siriveri-457a8631b"
          target="_blank"
          rel="noreferrer"
          aria-label="LinkedIn"
        >
          <FaLinkedin />
        </a>

      </div>

      {/* Mobile Menu Button */}
      <button
        className="menu-toggle"
        onClick={() => setMenuOpen(!menuOpen)}
        aria-label={menuOpen ? "Close menu" : "Open menu"}
        aria-expanded={menuOpen}
      >
        {menuOpen ? <FaXmark /> : <FaBars />}
      </button>

    </nav>
  );
}

export default Navbar;
