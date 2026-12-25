import "./ProjectModal.css"

import { getImageUrl } from "../utils/image"

const sections = [
  { key: "problem", title: "Bài toán", type: "text" },
  { key: "areas", title: "Các khu chức năng", type: "areas" },
  { key: "features", title: "Tính năng chính", type: "list" },
  { key: "architecture", title: "Kiến trúc hoạt động", type: "list" },
  { key: "challenges", title: "Khó khăn đã xử lý", type: "list" },
  { key: "future", title: "Hướng phát triển", type: "list" }
]

const Gallery = ({ shots }) => (
  <div className="modal-gallery">
    {shots.map((shot, i) => (
      <figure key={i}>
        <img src={getImageUrl(shot.image)} alt={shot.caption} />
        <figcaption>{shot.caption}</figcaption>
      </figure>
    ))}
  </div>
)

function ProjectModal({ project, onClose }) {
  return (
    <div className="modal-overlay" onClick={onClose}>
      <div
        className="modal-content"
        onClick={(e) => e.stopPropagation()}
      >

        <button className="modal-close" onClick={onClose}>
          ✕
        </button>

        {project.image && (
          <img
            src={getImageUrl(project.image)}
            alt={project.title}
            className="modal-image"
          />
        )}

        <h2 className="modal-title">{project.title}</h2>

        <p className="modal-desc">{project.description}</p>

        {project.stack && (
          <div className="modal-stack">
            {project.stack.map((tech, i) => (
              <span key={i}>{tech}</span>
            ))}
          </div>
        )}

        {sections.map(({ key, title, type }) => {
          const value = project[key]
          if (!value || (Array.isArray(value) && value.length === 0)) return null

          return (
            <section className="modal-section" key={key}>
              <h3>{title}</h3>

              {type === "text" && <p>{value}</p>}

              {type === "list" && (
                <ul>
                  {value.map((item, i) => (
                    <li key={i}>{item}</li>
                  ))}
                </ul>
              )}

              {type === "areas" && value.map((area, i) => (
                <div className="modal-area" key={i}>
                  <h4>{area.title}</h4>
                  <ul>
                    {area.features.map((item, j) => (
                      <li key={j}>{item}</li>
                    ))}
                  </ul>
                  {area.gallery && <Gallery shots={area.gallery} />}
                </div>
              ))}
            </section>
          )
        })}

        <div className="modal-links">
          {project.github && (
            <a href={project.github} target="_blank">GitHub</a>
          )}
          {project.demo && (
            <a href={project.demo} target="_blank">Live Demo</a>
          )}
        </div>

      </div>
    </div>
  )
}

export default ProjectModal
