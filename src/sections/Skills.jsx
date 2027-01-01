
import "../styles/Skills.css";

import { FaJava, FaCode, FaDatabase, FaTools, FaCubes, FaCss3Alt } from "react-icons/fa";

import {
  SiSpringboot,
  SiMysql,
  SiJavascript,
  SiHtml5,
  SiReact,
  SiBootstrap,
  SiTailwindcss,
  SiSpringsecurity,
  SiHibernate,
  SiGit,
  SiGithub,
  SiFirebase,
  SiPostman
} from "react-icons/si";

function Skills() {

  const skillCards = [
    {
      icon: FaCode,
      title: "Backend Development",
      description:
        "Building scalable backend applications and REST APIs using Java and Spring Boot.",
      skills: [
        { name: "Java", icon: FaJava },
        { name: "Hibernate", icon: SiHibernate },
        { name: "Spring Boot", icon: SiSpringboot },
        { name: "Microservices", icon: FaCubes },
        { name: "Spring Security", icon: SiSpringsecurity }
      ]
    },
    {
      icon: FaCode,
      title: "Frontend Development",
      description:
        "Creating responsive and interactive user interfaces using modern frontend technologies.",
      skills: [
        { name: "HTML5", icon: SiHtml5 },
        { name: "CSS3", icon: FaCss3Alt },
        { name: "JavaScript", icon: SiJavascript },
        { name: "React", icon: SiReact },
        { name: "Bootstrap", icon: SiBootstrap },
        { name: "Tailwind CSS", icon: SiTailwindcss }
      ]
    },
    {
      icon: FaDatabase,
      title: "Database Management",
      description:
        "Managing relational databases, writing SQL queries and handling application data.",
      skills: [
        { name: "MySQL", icon: SiMysql },
        { name: "Firebase Firestore", icon: SiFirebase }
        
      ]
    },
    {
      icon: FaTools,
      title: "Tools & Technologies",
      description:
        "Using development tools and version control to build, test and manage applications.",
      skills: [
        { name: "Git", icon: SiGit },
        { name: "GitHub", icon: SiGithub },
        { name: "Postman", icon: SiPostman }
      ]
    }
  ];

  return (
    <section id="skills" className="skills-section">

      <div className="skills-left">

        <h2>
          My <span>Skills</span>
        </h2>

        <h3>
          Technologies I use to
          <span> build applications.</span>
        </h3>

        <p>
          I enjoy developing modern web applications
          using Java Full Stack technologies. My skills
          cover backend development, frontend design,
          database management and application development.
        </p>

        <p>
          I continuously explore new technologies and
          improve my technical knowledge to build
          efficient, scalable and user-friendly applications.
        </p>

        <div className="skills-highlight">
          <span>Problem Solving</span>
          <span>Clean Code</span>
          <span>Continuous Learning</span>
        </div>

      </div>

      <div className="skills-grid">

        {skillCards.map((card, index) => {
          const CardIcon = card.icon;

          return (
            <div className="skill-card" key={index}>

              <div className="skill-card-heading">

                <CardIcon className="category-icon" />

                <h3>{card.title}</h3>

              </div>

              <p>{card.description}</p>

              <div className="skill-list">

                {card.skills.map((skill, i) => {
                  const SkillIcon = skill.icon;

                  return (
                    <div className="skill-item" key={i}>
                      <SkillIcon />
                      <span>{skill.name}</span>
                    </div>
                  );
                })}

              </div>

            </div>
          );
        })}

      </div>

    </section>
  );
}

export default Skills;
