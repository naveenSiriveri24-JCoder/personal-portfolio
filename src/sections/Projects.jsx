
import { useState } from "react";
import { FaArrowRight, FaArrowUpRightFromSquare } from "react-icons/fa6";
import { FiChevronLeft, FiChevronRight } from "react-icons/fi";

import "../styles/Projects.css";

function Projects() {

  const projects = [
    {
      title: "Online Course Management System",
      description:
        "A full-stack web application that allows students to enroll in courses and manage their learning activities. Includes admin management, authentication and course management features.",

      technologies: [
        "Java",
        "Spring Boot",
        "React",
        "MySQL",
        "Spring Security",
        "JWT"
      ],

      github: "https://github.com/your-username/online-course-management"
    },

    {
      title: "ExpenseFlow - Expense Tracker",
      description:
        "A personal expense tracking application designed to manage monthly expenses, monitor bills and organize financial records through a simple and user-friendly interface.",

      technologies: [
        "HTML",
        "CSS",
        "JavaScript",
        "PWA",
        "Google Sheets"
      ],

      github: "https://github.com/your-username/expenseflow"
    },

    {
      title: "Employee Management System",
      description:
        "An application for managing employee information with features to add, update, view and delete employee records using Java and database connectivity.",

      technologies: [
        "Java",
        "JDBC",
        "MySQL",
        "SQL"
      ],

      github: "https://github.com/your-username/employee-management"
    }
  ];

  const [currentPage, setCurrentPage] = useState(0);

  const projectsPerPage = 2;

  const totalPages = Math.ceil(
    projects.length / projectsPerPage
  );

  const visibleProjects = projects.slice(
    currentPage * projectsPerPage,
    currentPage * projectsPerPage + projectsPerPage
  );

  const nextPage = () => {
    setCurrentPage((prev) =>
      prev < totalPages - 1 ? prev + 1 : 0
    );
  };

  const previousPage = () => {
    setCurrentPage((prev) =>
      prev > 0 ? prev - 1 : totalPages - 1
    );
  };

  return (
    <section id="projects" className="projects-section">

      {/* Section Heading */}
      <div className="projects-heading">

        <h2>
          My <span>Projects</span>
        </h2>

        <p>
          Some of the projects I've built using modern
          technologies and development practices.
        </p>

      </div>

      {/* Carousel */}
      <div className="projects-carousel">

        <div className="projects-grid" key={currentPage}>

          {visibleProjects.map((project, index) => (

            <div className="project-card" key={project.title}>

              <div className="project-number">
                0{currentPage * projectsPerPage + index + 1}
              </div>

              <div className="project-content">

                <h3>{project.title}</h3>

                <p>{project.description}</p>

                <div className="project-technologies">

                  {project.technologies.map((tech, i) => (
                    <span key={i}>{tech}</span>
                  ))}

                </div>

              </div>

              <div className="project-footer">

                <span>Explore Project</span>

                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="project-link"
                  aria-label={`View ${project.title} on GitHub`}
                >
                  <FaArrowUpRightFromSquare />
                </a>

              </div>

            </div>

          ))}

        </div>

      </div>

      {/* Carousel Controls */}
      <div className="projects-controls">

        <div className="projects-pagination">

          <span>
            {String(currentPage + 1).padStart(2, "0")}
          </span>

          <div className="pagination-line">
            <div
              className="pagination-progress"
              style={{
                width: `${((currentPage + 1) / totalPages) * 100}%`
              }}
            ></div>
          </div>

          <span>
            {String(totalPages).padStart(2, "0")}
          </span>

        </div>

        <div className="projects-arrows">

          <button
            onClick={previousPage}
            aria-label="Previous projects"
            className="carousel-btn"
          >
            <FiChevronLeft />
          </button>

          <button
            onClick={nextPage}
            aria-label="Next projects"
            className="carousel-btn"
          >
            <FiChevronRight />
          </button>

        </div>

      </div>

    </section>
  );
}

export default Projects;
