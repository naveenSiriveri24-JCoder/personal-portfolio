import "../styles/About.css";
import {
  FaDownload
} from "react-icons/fa6";
function About() {
  return (
    <section id="about" className="about-section">

      <h2 className="section-title">About <span>Me</span></h2>

      <div className="about-container">

        <div className="about-content">

          <h3>Java Full Stack Developer</h3>

          <p>
            I'm a passionate Java Full Stack Developer
            focused on building modern, scalable web applications.

            I specialize in Java, Spring Boot, React and SQL, 
            developing efficient and user-friendly solutions.

            I enjoy solving complex problems, exploring new technologies 
            and transforming ideas into impactful applications.
          </p>

          <a href="/assets/Siriveri_Naveen_Resume.pdf" download="Siriveri_Naveen_Resume.pdf" className="resume-btn">
            Download Resume <FaDownload />
          </a>

        </div>

        <div className="about-details">

          <div className="detail-card">
            <h3>Development</h3>
            <p>Java | Spring Boot | React | SQL</p>
          </div>

          <div className="detail-card">
            <h3>Experience</h3>
            <p> 2+ years Java Full Stack Development</p>
          </div>

          <div className="detail-card">
            <h3>Education</h3>
            <p>B.Tech - Electrical Engineering</p>
          </div>
        </div>

      </div>
    </section>
  );
}

export default About;