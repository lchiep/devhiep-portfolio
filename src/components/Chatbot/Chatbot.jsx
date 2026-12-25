import { useState, useRef, useEffect } from "react"
import { FaTimes, FaPaperPlane } from "react-icons/fa"
import "./Chatbot.css"

const API_URL = import.meta.env.VITE_API_URL
const MAX_LEN = 1000

const INTRO = {
  role: "assistant",
  content: "Xin chào! Mình là Trợ lý DevHiep. Bạn muốn tìm hiểu điều gì về portfolio này?",
  intro: true
}

const SUGGESTIONS = [
  "Portfolio này có dự án nào?",
  "DevHiep biết những công nghệ nào?",
  "Làm sao để liên hệ DevHiep?"
]

const Chatbot = ({ onClose }) => {
  const [messages, setMessages] = useState([INTRO])
  const [input, setInput] = useState("")
  const [loading, setLoading] = useState(false)
  const bottomRef = useRef(null)

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" })
  }, [messages, loading])

  // Cập nhật tin nhắn assistant cuối cùng (đang được stream)
  const appendToLast = (chunk) =>
    setMessages((prev) => {
      const copy = [...prev]
      const last = copy[copy.length - 1]
      copy[copy.length - 1] = { ...last, content: last.content + chunk }
      return copy
    })

  const setLastError = (msg) =>
    setMessages((prev) => {
      const copy = [...prev]
      const last = copy[copy.length - 1]
      copy[copy.length - 1] = {
        ...last,
        content: last.content || msg,
        error: !last.content
      }
      return copy
    })

  const sendText = async (raw) => {
    const text = raw.trim()
    if (!text || loading) return

    const next = [...messages, { role: "user", content: text }]
    setMessages([...next, { role: "assistant", content: "" }])
    setInput("")
    setLoading(true)

    const history = next
      .filter((m) => !m.intro)
      .map(({ role, content }) => ({ role, content }))

    try {
      const res = await fetch(`${API_URL}/api/chat`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: history })
      })

      if (!res.ok) {
        const data = await res.json().catch(() => ({}))
        throw new Error(data.message || "Lỗi")
      }

      const reader = res.body.getReader()
      const decoder = new TextDecoder()
      while (true) {
        const { done, value } = await reader.read()
        if (done) break
        appendToLast(decoder.decode(value, { stream: true }))
      }
      appendToLast(decoder.decode())
    } catch (err) {
      setLastError(
        err.message && err.message !== "Lỗi"
          ? err.message
          : "Xin lỗi, mình chưa trả lời được. Bạn thử lại sau nhé."
      )
    } finally {
      setLoading(false)
    }
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    sendText(input)
  }

  const showSuggestions = messages.length === 1 && !loading
  const lastIndex = messages.length - 1
  // Đang chờ chữ đầu tiên: hiện biểu tượng đang gõ thay cho bong bóng trống
  const waiting = loading && messages[lastIndex]?.content === ""

  return (
    <div className="chat-overlay" onClick={onClose}>
      <div className="chat-panel" onClick={(e) => e.stopPropagation()}>
        <div className="chat-header">
          <div className="chat-avatar">
            <img src="/chatbot-icon.png" alt="" />
          </div>
          <div className="chat-title">
            <strong>Trợ lý DevHiep</strong>
            <span className="chat-status">
              <i /> Đang trực tuyến
            </span>
          </div>
          <button className="chat-close" onClick={onClose} aria-label="Đóng">
            <FaTimes />
          </button>
        </div>

        <div className="chat-body">
          {messages.map((m, i) => {
            if (waiting && i === lastIndex) return null
            return (
              <div
                key={i}
                className={`chat-row ${m.role}`}
              >
                {m.role === "assistant" && (
                  <div className="chat-mini-avatar"><img src="/chatbot-icon.png" alt="" /></div>
                )}
                <div className={`chat-msg ${m.role}${m.error ? " error" : ""}`}>
                  {m.content}
                </div>
              </div>
            )
          })}

          {waiting && (
            <div className="chat-row assistant">
              <div className="chat-mini-avatar"><img src="/chatbot-icon.png" alt="" /></div>
              <div className="chat-msg assistant typing">
                <span /><span /><span />
              </div>
            </div>
          )}

          {showSuggestions && (
            <div className="chat-suggestions">
              {SUGGESTIONS.map((s) => (
                <button key={s} type="button" onClick={() => sendText(s)}>
                  {s}
                </button>
              ))}
            </div>
          )}

          <div ref={bottomRef} />
        </div>

        <form className="chat-form" onSubmit={handleSubmit}>
          <input
            value={input}
            maxLength={MAX_LEN}
            placeholder="Nhập câu hỏi của bạn..."
            onChange={(e) => setInput(e.target.value)}
            disabled={loading}
          />
          <button type="submit" disabled={loading || !input.trim()} aria-label="Gửi">
            <FaPaperPlane />
          </button>
        </form>
      </div>
    </div>
  )
}

export default Chatbot
