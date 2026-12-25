import { useState } from "react"
import Chatbot from "../Chatbot/Chatbot"
import "./FloatingContact.css"

const FloatingContact = () => {
  const [open, setOpen] = useState(false)

  return (
    <>
      <div
        className="floating-contact-btn"
        onClick={() => setOpen(true)}
      >
        <img src="/chatbot-icon.png" alt="Chatbot" className="floating-chat-icon" />
      </div>

      {open && (
        <Chatbot onClose={() => setOpen(false)} />
      )}
    </>
  )
}

export default FloatingContact
