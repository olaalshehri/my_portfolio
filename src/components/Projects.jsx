import { useState } from "react";
import projects from "../data/Projects.js";

function Projects() {
  const [activeProject, setActiveProject] = useState(null);
  return (
    <section id="projects" className="projects">
      <div className="projects-container">
        <h2 className="section-title">أعمالي</h2>
        <p className="section-desc">بعض المشاريع التي اشتغلت عليها</p>

        <div className="projects-grid">
          {projects.map((project) => (
            <div className="project-card" key={project.id}>
              <div className="project-image">
                <img src={project.image} alt={project.title} />
              </div>

              <div className="project-info">
                <h3 className="project-title">{project.title}</h3>

                <p className="project-summary">{project.description}</p>

                <div className="project-tech">
                  {project.technologies.map((tech) => (
                    <span key={tech}>{tech}</span>
                  ))}
                </div>

                <button
                  className="btn-project"
                  onClick={() =>
                    setActiveProject(
                      activeProject === project.id ? null : project.id,
                    )
                  }
                >
                  {activeProject === project.id
                    ? "إخفاء التفاصيل"
                    : "عرض التفاصيل"}
                </button>
              </div>
            </div>
          ))}
        </div>
        
        {activeProject !== null && (
          <div
            className="project-details-overlay"
            onClick={() => setActiveProject(null)}
          >
            <div
              className="project-details"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                className="project-close"
                onClick={() => setActiveProject(null)}
              >
                ×
              </button>

              {projects
                .filter((project) => project.id === activeProject)
                .map((project) => (
                  <div key={project.id}>
                    <h3>{project.title}</h3>

                    <p>{project.description}</p>

                    <h4>المميزات</h4>
                    <ul>
                      {project.features.map((feature, index) => (
                        <li key={index}>{feature}</li>
                      ))}
                    </ul>

                    <h4>دوري في المشروع</h4>
                    <p>{project.role}</p>

                    <h4>التقنيات المستخدمة</h4>
                    <div className="project-tech">
                      {project.technologies.map((tech) => (
                        <span key={tech}>{tech}</span>
                      ))}
                    </div>

                    <h4>صور المشروع</h4>
                    <div className="project-gallery">
                      {project.gallery.map((image, index) => (
                        <img
                          key={index}
                          src={image}
                          alt={`${project.title} ${index + 1}`}
                        />
                      ))}
                    </div>

                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-project"
                    >
                      عرض المشروع على GitHub
                    </a>
                  </div>
                ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

export default Projects;
