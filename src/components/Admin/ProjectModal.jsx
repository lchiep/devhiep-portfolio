import { useEffect, useState } from "react"
import { FaTimes } from "react-icons/fa"
import { getImageUrl } from "../../utils/image"

const EMPTY_FORM = { title: "", description: "", category: "" }

const ProjectModal = ({
  isOpen,
  onClose,
  onSubmit,
  editingProject,
  loading
}) => {
  const [form, setForm] = useState(EMPTY_FORM)
  const [imageFile, setImageFile] = useState(null)
  const [preview, setPreview] = useState("")

  useEffect(() => {
    if (!isOpen) return

    if (!editingProject) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setForm(EMPTY_FORM)
      setPreview("")
      setImageFile(null)
      return
    }

    setForm({
      title: editingProject.title || "",
      description: editingProject.description || "",
      category: editingProject.category || ""
    })
    setPreview(getImageUrl(editingProject.image))
    setImageFile(null)
  }, [editingProject, isOpen])

  if (!isOpen) return null

  const handleChange = (e) => {
    const { name, value } = e.target
    setForm(prev => ({ ...prev, [name]: value }))
  }

  const handleImageChange = (e) => {
    const file = e.target.files[0]
    if (!file) return
    setImageFile(file)

    const reader = new FileReader()
    reader.onloadend = () => setPreview(reader.result)
    reader.readAsDataURL(file)
  }

  const handleSubmit = (e) => {
    e.preventDefault()

    const formData = new FormData()
    Object.entries(form).forEach(([k, v]) =>
      formData.append(k, v)
    )

    if (imageFile) {
      formData.append("image", imageFile)
    }

    onSubmit(formData)
  }

  return (
    <div className="admin-modal-overlay" onClick={loading ? undefined : onClose}>
      <div className="admin-modal" onClick={(e) => e.stopPropagation()}>
        <div className="admin-modal-header">
          <h3>{editingProject ? "Edit project" : "New project"}</h3>
          <button
            type="button"
            className="admin-modal-close"
            onClick={onClose}
            disabled={loading}
            aria-label="Close"
          >
            <FaTimes />
          </button>
        </div>

        <form className="admin-form" onSubmit={handleSubmit}>
          <label>
            Title
            <input name="title" value={form.title} onChange={handleChange} required />
          </label>

          <label>
            Category
            <input
              name="category"
              value={form.category}
              onChange={handleChange}
              list="project-categories"
              required
            />
            <datalist id="project-categories">
              <option value="Fullstack" />
              <option value="Frontend" />
              <option value="Backend" />
              <option value="React" />
              <option value="Web" />
            </datalist>
          </label>

          <label>
            Description
            <textarea
              name="description"
              rows={4}
              value={form.description}
              onChange={handleChange}
              required
            />
          </label>

          <label>
            Cover image
            <input type="file" accept="image/*" onChange={handleImageChange} />
          </label>

          {preview && (
            <img className="admin-preview" src={preview} alt="Preview" />
          )}

          <div className="admin-form-actions">
            <button
              type="button"
              className="admin-btn-ghost"
              onClick={onClose}
              disabled={loading}
            >
              Cancel
            </button>
            <button type="submit" className="admin-btn-primary" disabled={loading}>
              {loading ? "Saving..." : editingProject ? "Update" : "Create"}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default ProjectModal
