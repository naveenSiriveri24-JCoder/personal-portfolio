
import "../styles/Experience.css";

function Experience() {
  const experiences = [

    {
      role: "Java Full Stack Developer",
      company: "Highspring India LLP",
      duration: "2024 - Present",
      type: "Full-Time",
      points: [
        "Develop and maintain web applications using Java, Spring Boot and React.",
        "Build RESTful APIs and implement backend business logic.",
        "Work with Spring Data JPA and SQL databases for data management.",
        "Implement application security, authentication and authorization.",
        "Collaborate with team members to develop and improve application features."
      ],
      skills: [
        "Java",
        "Spring Boot",
        "React",
        "SQL",
        "REST APIs",
        "Spring Data JPA",
        "Java Script"
      ]
    },
    {
      role: "Freelance Subject Matter Expert",
      company: "Chegg India",
      duration: "Feb 2022 - Nov 2024",
      type: "Freelance",
      points: [
        "Provided accurate and well-structured solutions to academic problems.",
        "Reviewed and evaluated solutions to ensure quality, accuracy and clarity.",
        "Managed multiple tasks while meeting deadlines and productivity targets.",
        "Maintained clear documentation and followed quality guidelines.",
        "Collaborated with team members through knowledge-sharing sessions."
      ],
      skills: [
        "MS Excel",
        "MS Word",
        "Google Sheets",
        "Google Docs",
        "Research",
        "Documentation",
        "Problem Solving"
      ]
    }
  ];

  return (
    <section id="experience" className="experience-section">

      <h2 className="section-title">
        My <span>Experience</span>
      </h2>

      <div className="experience-container">

        {experiences.map((exp, index) => (
          <div className="experience-card" key={index}>

            <div className="experience-header">
              <div>
                <h3>{exp.role}</h3>
                <h4>{exp.company}</h4>
              </div>

              <span className="experience-date">
                {exp.duration}
              </span>
            </div>

            <p className="experience-type">{exp.type}</p>

            <ul>
              {exp.points.map((point, i) => (
                <li key={i}>{point}</li>
              ))}
            </ul>

            <div className="experience-skills">
              {exp.skills.map((skill, i) => (
                <span key={i}>{skill}</span>
              ))}
            </div>

          </div>
        ))}

      </div>
    </section>
  );
}

export default Experience;
