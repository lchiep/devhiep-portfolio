import { useEffect, useState } from "react"
import { useNavigate } from "react-router-dom"
import "./RoleModal.css"

// Vào từ nút "View site" trong admin thì bỏ qua popup, mặc định là người xem
const cameFromAdmin = sessionStorage.getItem("fromAdmin") === "1"

const RoleModal = () => {
  const [open, setOpen] = useState(!cameFromAdmin)
  const navigate = useNavigate()
  const isLoggedIn = !!localStorage.getItem("token")

  useEffect(() => {
    sessionStorage.removeItem("fromAdmin")
  }, [])

  const closeAsViewer = () => setOpen(false)

  useEffect(() => {
    if (!open) return
    const onKey = (e) => {
      if (e.key === "Escape") setOpen(false)
    }
    document.addEventListener("keydown", onKey)
    return () => document.removeEventListener("keydown", onKey)
  }, [open])

  if (!open) return null

  const chooseAdmin = () => {
    setOpen(false)
    navigate(isLoggedIn ? "/admin" : "/login")
  }

  return (
    <div className="role-overlay" onClick={closeAsViewer}>
      <div
        className="role-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="role-title"
        onClick={(e) => e.stopPropagation()}
      >
        <button className="role-close" onClick={closeAsViewer} aria-label="Đóng">
          ✕
        </button>

        <h2 id="role-title" className="role-title">Bạn là ai?</h2>
        <p className="role-subtitle">Chọn cách bạn muốn tương tác với trang này</p>

        <div className="role-options">
          <button className="role-card" onClick={closeAsViewer}>
            <span className="role-icon">👀</span>
            <span className="role-name">Người xem</span>
            <span className="role-desc">Xem thông tin và hỏi đáp với chatbot của dự án</span>
          </button>

          <button className="role-card role-card-admin" onClick={chooseAdmin}>
            <span className="role-icon">🛠️</span>
            <span className="role-name">Admin</span>
            <span className="role-desc">Đăng nhập để sửa thông tin trang</span>
          </button>
        </div>
      </div>
    </div>
  )
}

export default RoleModal
