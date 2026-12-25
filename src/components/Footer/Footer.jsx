import "./Footer.css"
import {
  FaFacebookF,
  FaInstagram,
  FaGithub,
  FaPhoneAlt,
  FaEnvelope
} from "react-icons/fa"
import ReactCountryFlag from "react-country-flag"

const socials = [
  { icon: <FaFacebookF />, label: "Facebook", href: "https://www.facebook.com/luu.hiep.461378" },
  { icon: <FaInstagram />, label: "Instagram", href: "https://www.instagram.com/_luu.chieepj/" },
  { icon: <FaGithub />, label: "GitHub", href: "https://github.com/lchiep?tab=repositories" },
  { icon: <FaPhoneAlt />, label: "Điện thoại", href: "tel:+84985361244" },
  { icon: <FaEnvelope />, label: "Email", href: "mailto:luuhiep123mc@gmail.com" }
]

const members = [
  { label: "Portfolio", href: "https://devhiep-portfolio.vercel.app" },
  { label: "Blog cá nhân", href: "#" },
  { label: "GitHub Pages", href: "#" }
]

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-inner">

        {/* BRAND */}
        <div className="footer-brand">
          <h2 className="footer-logo">DevHiep</h2>
          <p className="footer-tagline">Backend Developer Intern, xây dựng hệ thống gọn gàng và đáng tin cậy.</p>

          <div className="footer-social">
            {socials.map((item) => (
              <a key={item.label} href={item.href} aria-label={item.label} title={item.label}>
                {item.icon}
              </a>
            ))}
          </div>

          <div className="footer-location">
            <ReactCountryFlag svg countryCode="VN" className="vn-flag" />
            <span>Việt Nam</span>
          </div>
        </div>

        {/* MEMBER SITES */}
        <div className="footer-col">
          <h4>Website thành viên</h4>
          <ul className="footer-links">
            {members.map((item) => (
              <li key={item.label}>
                <a href={item.href}>{item.label}</a>
              </li>
            ))}
          </ul>
        </div>

        {/* CONTACT */}
        <div className="footer-col">
          <h4>Hợp tác & Liên hệ</h4>
          <a className="footer-contact-item" href="tel:+84985361244">
            <span className="footer-contact-icon"><FaPhoneAlt /></span>
            <span>0985 361 244</span>
          </a>
          <a className="footer-contact-item" href="mailto:luuhiep123mc@gmail.com">
            <span className="footer-contact-icon"><FaEnvelope /></span>
            <span>luuhiep123mc@gmail.com</span>
          </a>
        </div>

        {/* QR */}
        <div className="footer-col qr-col">
          <h4>QR Connect</h4>
          <div className="qr-card">
            <img src="/QR.png" alt="QR Connect" />
          </div>
          <span className="qr-caption">Scan to connect</span>
        </div>

      </div>

      <div className="footer-bottom">
        © 2026 DevHiep. All rights reserved.
      </div>
    </footer>
  )
}

export default Footer
