import { useEffect, useRef, useState } from "react"
import { toast } from "react-toastify"
import { FaFilePdf, FaUpload } from "react-icons/fa"

import api from "../../utils/api"
import "./AdminCv.css"

const MAX_SIZE = 5 * 1024 * 1024

const AdminCv = () => {
  const [info, setInfo] = useState(null)
  const [uploading, setUploading] = useState(false)
  const inputRef = useRef(null)

  const fetchInfo = async () => {
    try {
      const res = await api.get("/cv/info")
      setInfo(res.data)
    } catch (err) {
      console.error(err)
      setInfo(null)
    }
  }

  useEffect(() => {
    fetchInfo()
  }, [])

  const handleFile = async (e) => {
    const file = e.target.files?.[0]
    e.target.value = ""
    if (!file) return

    if (file.type !== "application/pdf") {
      toast.error("Chỉ chấp nhận file PDF")
      return
    }
    if (file.size > MAX_SIZE) {
      toast.error("File tối đa 5MB")
      return
    }

    const formData = new FormData()
    formData.append("cv", file)

    try {
      setUploading(true)
      const res = await api.post("/cv", formData)
      setInfo(res.data)
      toast.success("Đã cập nhật CV")
    } catch (err) {
      console.error(err)
      toast.error(err.response?.data?.msg || "Tải CV lên thất bại")
    } finally {
      setUploading(false)
    }
  }

  return (
    <section className="admin-cv">
      <div className="admin-cv-info">
        <FaFilePdf className="admin-cv-icon" />
        <div>
          <strong>CV hiện tại</strong>
          <p>
            {info
              ? `${info.filename} · ${new Date(info.uploadedAt).toLocaleString("vi-VN")}`
              : "Chưa có CV nào được tải lên"}
          </p>
        </div>
      </div>

      <button
        type="button"
        className="admin-cv-upload"
        disabled={uploading}
        onClick={() => inputRef.current?.click()}
      >
        <FaUpload />
        {uploading ? "Đang tải lên..." : "Tải CV mới"}
      </button>

      <input
        ref={inputRef}
        type="file"
        accept="application/pdf"
        hidden
        onChange={handleFile}
      />
    </section>
  )
}

export default AdminCv
