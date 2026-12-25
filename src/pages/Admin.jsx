import { useEffect, useState, useCallback } from "react"
import { useNavigate } from "react-router-dom"
import { toast } from "react-toastify"
import { FaExternalLinkAlt, FaSignOutAlt } from "react-icons/fa"

import AdminTable from "../components/AdminTable"
import AdminProjects from "../components/Admin/AdminProjects"
import AdminCv from "../components/Admin/AdminCv"
import LoadingSpinner from "../components/ui/LoadingSpinner"
import "./Admin.css"

import api from "../utils/api"
import { isTokenValid } from "../utils/auth"
import { logout } from "../utils/logout"

const Admin = ({ initialTab = "contacts" }) => {
  const [tab, setTab] = useState(initialTab)
  const [contacts, setContacts] = useState([])
  const [loading, setLoading] = useState(false)

  const navigate = useNavigate()

  // ========================
  // FETCH CONTACTS
  // ========================
  const fetchContacts = useCallback(async () => {
    try {
      setLoading(true)

      const res = await api.get("/contact")
      setContacts(res.data || [])

    } catch (err) {
      console.error(err)
      toast.error("Load contacts failed")
    } finally {
      setLoading(false)
    }
  }, []) // ❗ KHÔNG đưa toast vào dependency

  // ========================
  // PROTECT ADMIN
  // ========================
  useEffect(() => {
    if (!isTokenValid()) {
      localStorage.removeItem("token")
      navigate("/login")
      return
    }

    fetchContacts()
  }, [fetchContacts, navigate])

  // ========================
  // DELETE CONTACT
  // ========================
  const deleteContact = async (id) => {
    if (!window.confirm("Delete this contact?")) return

    try {
      await api.delete(`/contact/${id}`)

      toast.success("Deleted successfully")
      fetchContacts()

    } catch (err) {
      console.error(err)
      toast.error("Delete failed")
    }
  }

  // ========================
  return (
    <div className="admin-page">
      <header className="admin-header">
        <div className="admin-title-group">
          <h2 className="admin-title">Admin Dashboard</h2>
          <p className="admin-subtitle">
            {tab === "contacts" ? "Contact messages" : "Portfolio projects"}
            {tab === "contacts" && !loading && (
              <span className="admin-count">{contacts.length}</span>
            )}
          </p>
        </div>

        <div className="admin-header-actions">
          <a
            className="admin-view-site"
            href="/"
            onClick={() => sessionStorage.setItem("fromAdmin", "1")}
          >
            <FaExternalLinkAlt />
            View site
          </a>

          <button className="admin-logout" onClick={logout}>
            <FaSignOutAlt />
            Logout
          </button>
        </div>
      </header>

      <AdminCv />

      <nav className={`admin-tabs ${tab}`} role="tablist">
        <span className="admin-tabs-thumb" aria-hidden="true" />
        <button
          role="tab"
          aria-selected={tab === "contacts"}
          className={`admin-tab ${tab === "contacts" ? "active" : ""}`}
          onClick={() => setTab("contacts")}
        >
          Contacts
        </button>
        <button
          role="tab"
          aria-selected={tab === "projects"}
          className={`admin-tab ${tab === "projects" ? "active" : ""}`}
          onClick={() => setTab("projects")}
        >
          Projects
        </button>
      </nav>

      <section className="admin-card">
        {tab === "contacts" ? (
          loading ? (
            <div className="admin-loading">
              <LoadingSpinner size={32} />
            </div>
          ) : (
            <AdminTable
              contacts={contacts}
              onDelete={deleteContact}
            />
          )
        ) : (
          <AdminProjects />
        )}
      </section>
    </div>
  )
}

export default Admin
