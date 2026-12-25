import { FaArrowRight, FaCode } from "react-icons/fa"
import "./ProjectCard.css"
import { getImageUrl } from "../utils/image"

function ProjectCard({ project, index = 0, onClick }) {
  const number = String(project.number ?? index + 1).padStart(2, "0")

  return (
    <div
      className="project-card"
      onClick={onClick}
      style={{ animationDelay: `${index * 0.1}s` }}
    >
      <div className="project-glow" />

      <div className="project-image-wrapper">
        {project.image ? (
          <img
            src={getImageUrl(project.image)}
            alt={project.title}
            className="project-image"
          />
        ) : (
          <div className="project-image-placeholder">
            <FaCode />
          </div>
        )}
        <span className="project-number">{number}</span>
      </div>

      <div className="project-content">
        {project.category && (
          <span className="project-category">
            {project.category}
          </span>
        )}

        <h3 className="project-title">{project.title}</h3>

        <p className="project-desc">
          {project.description}
        </p>

        <div className="project-footer">
          <span className="project-more">
            <FaArrowRight />
          </span>
        </div>
      </div>
    </div>
  )
}

export default ProjectCard
