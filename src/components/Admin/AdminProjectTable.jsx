import { FaEdit, FaImage, FaTrashAlt } from "react-icons/fa"
import { getImageUrl } from "../../utils/image"
import "../AdminTable.css"
import "./AdminProjects.css"

const AdminProjectTable = ({ projects, onEdit, onDelete }) => {
  if (!projects?.length) {
    return (
      <div className="admin-empty">
        <FaImage />
        <p>No projects yet. Create your first one.</p>
      </div>
    )
  }

  return (
    <div className="admin-table-wrap">
      <table className="admin-table">
        <thead>
          <tr>
            <th className="col-thumb">Cover</th>
            <th className="col-name">Title</th>
            <th className="col-category">Category</th>
            <th>Description</th>
            <th className="col-proj-action">Action</th>
          </tr>
        </thead>

        <tbody>
          {projects.map(p => (
            <tr key={p.id}>
              <td className="col-thumb">
                {p.image ? (
                  <img className="proj-thumb" src={getImageUrl(p.image)} alt={p.title} />
                ) : (
                  <span className="proj-thumb proj-thumb-empty">
                    <FaImage />
                  </span>
                )}
              </td>
              <td className="cell-name">{p.title}</td>
              <td>
                {p.category && <span className="proj-category">{p.category}</span>}
              </td>
              <td className="cell-message">{p.description}</td>
              <td className="col-proj-action">
                <div className="proj-actions">
                  <button className="admin-edit-btn" onClick={() => onEdit(p)}>
                    <FaEdit /> Edit
                  </button>
                  <button className="admin-delete-btn" onClick={() => onDelete(p.id)}>
                    <FaTrashAlt /> Delete
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export default AdminProjectTable
