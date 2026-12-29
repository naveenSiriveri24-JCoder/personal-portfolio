import { FaGithub, FaLinkedin } from "react-icons/fa";
import "../styles/Navbar.css";

function Navbar() {

  const navItems = [
    { name: "Home", id: "home" },
    { name: "About", id: "about" },
    { name: "Experience", id: "experience" },
    { name: "Skills", id: "skills" },
    { name: "Projects", id: "projects" },
    { name: "Contact", id: "contact" }
  ];

  const handleNavigation = (id) => {
    document.getElementById(id)?.scrollIntoView({
      behavior: "smooth"
    });
  };

  return (
    <nav className="navbar">

      <div className="nav-logo">
        <h2>Portfolio.</h2>
      </div>

      <ul className="nav-links">
        {navItems.map((item) => (
          <li key={item.id}>
            <button
              onClick={() => handleNavigation(item.id)}
            >
              {item.name}
            </button>
          </li>
        ))}
      </ul>

      <div className="nav-socials">
        <a href="https://github.com/" target="_blank" rel="noreferrer">
          <FaGithub />
        </a>

        <a href="https://github.com/naveenSiriveri24-JCoder" target="_blank" rel="noreferrer">
          <FaLinkedin />
        </a>
      </div>

    </nav>
  );
}

export default Navbar;