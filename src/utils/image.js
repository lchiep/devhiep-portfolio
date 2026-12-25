// Ảnh project: server lưu "/uploads/<file>" khi upload, còn dữ liệu cũ có thể chỉ là "<file>".
const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000"

export const getImageUrl = (image) => {
  if (!image) return ""
  if (/^https?:\/\//.test(image)) return image

  const path = image.startsWith("/uploads/") ? image : `/uploads/${image}`
  return `${API_URL}${path}`
}
