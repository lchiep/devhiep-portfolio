import "./Navbar.css"
import { useContext } from "react"
import { LanguageContext } from "../context/LanguageContext"
import { logout } from "../utils/logout"

function Navbar() {
  const { lang, changeLanguage } = useContext(LanguageContext)
  const isLoggedIn = !!localStorage.getItem("token")

  return (
    <nav className="navbar">
      {/* LOGO */}
      <div className="logo">
        <a href="#home">DevHiep</a>
      </div>

      <ul className="menu">
        <li><a href="#home">Home</a></li>
        <li><a href="#timeline">Journey</a></li>
        <li><a href="#skills">Skills</a></li>
        <li><a href="#projects">Projects</a></li>
        <li><a href="#contact">Contact</a></li>

        <li
          className="lang-btn"
          onClick={() => changeLanguage(lang === "vn" ? "en" : "vn")}
        >
          {lang.toUpperCase()}
        </li>

        {/* Admin: ảnh của bạn (bấm để đăng xuất) | Người xem: icon chung */}
        {isLoggedIn ? (
          <img
            src="/me.png"
            alt="Admin"
            className="user-avatar"
            onClick={logout}
            title="Click to logout"
          />
        ) : (
          <img
            src="/viewer-icon.png"
            alt="Người xem"
            className="user-avatar"
            title="Người xem"
          />
        )}
      </ul>
    </nav>
  )
}

export default Navbar