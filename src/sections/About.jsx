import "../styles/About.css";

function About() {
  return (
    <section id="about" className="about-section">

      <h2 className="section-title">About <span>Me</span></h2>

      <div className="about-container">

        <div className="about-content">

          <h3>Java Full Stack Developer</h3>

          <p>
            I'm a passionate Java Full Stack Developer
            with a background in Electrical Engineering.

            I enjoy developing modern web applications
            using Java, Spring Boot, React and SQL.

            I love solving problems, exploring new
            technologies and building practical solutions.
          </p>

          <a href="/resume.pdf" download className="resume-btn">
            Download Resume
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