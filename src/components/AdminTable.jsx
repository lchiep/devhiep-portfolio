import { useState } from "react"
import { FaInbox, FaTrashAlt } from "react-icons/fa"
import "./AdminTable.css"

const AdminTable = ({ contacts, onDelete }) => {
  const [deletingId, setDeletingId] = useState(null)

  // ========================
  // EMPTY STATE
  // ========================
  if (!contacts || contacts.length === 0) {
    return (
      <div className="admin-empty">
        <FaInbox />
        <p>No contacts found.</p>
      </div>
    )
  }

  // ========================
  // RENDER TABLE
  // ========================
  return (
    <div className="admin-table-wrap">
      <table className="admin-table">
        <thead>
          <tr>
            <th className="col-name">Name</th>
            <th className="col-email">Email</th>
            <th className="col-message">Message</th>
            <th className="col-action">Action</th>
          </tr>
        </thead>

        <tbody>
          {contacts.map((item) => (
            <tr key={item.id}>
              <td className="cell-name">{item.name}</td>
              <td className="cell-email">{item.email}</td>
              <td className="cell-message">{item.message}</td>
              <td className="col-action">
                <button
                  className="admin-delete-btn"
                  disabled={deletingId === item.id}
                  onClick={async () => {
                    try {
                      setDeletingId(item.id)
                      await onDelete(item.id)
                    } finally {
                      setDeletingId(null)
                    }
                  }}
                >
                  <FaTrashAlt />
                  {deletingId === item.id ? "Deleting..." : "Delete"}
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export default AdminTable
