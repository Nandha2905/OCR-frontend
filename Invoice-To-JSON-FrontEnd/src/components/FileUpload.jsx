import { useState } from "react"

function FileUpload({ onFileSelect }) {

  const [fileName, setFileName] = useState("")
  const [error, setError] = useState("")

  const ALLOWED_TYPES = [
    "application/pdf",
    "image/jpeg",
    "image/png",
    "image/tiff",
    "image/webp",
    "image/bmp"
  ]

  function handleChange(e) {
    const file = e.target.files[0]
    setError("")

    if (file) {
      // Validate file type
      if (!ALLOWED_TYPES.includes(file.type.toLowerCase())) {
        setError(`Unsupported file type: ${file.type}. Allowed: PDF, JPEG, PNG, TIFF, WebP, BMP`)
        setFileName("")
        return
      }

      // Validate file size (max 10MB)
      const maxSize = 10 * 1024 * 1024 // 10MB
      if (file.size > maxSize) {
        setError(`File size exceeds 10MB limit. Your file: ${(file.size / 1024 / 1024).toFixed(2)}MB`)
        setFileName("")
        return
      }

      setFileName(file.name)
      onFileSelect(file)
    }
  }

  return (
    <div className="upload-container">
      <input
        type="file"
        accept=".pdf,.png,.jpg,.jpeg,.tiff,.webp,.bmp"
        onChange={handleChange}
      />

      {error && (
        <p style={{ color: '#ff6b6b', fontSize: '14px', marginTop: '10px', fontWeight: '600' }}>
          ⚠️ {error}
        </p>
      )}

      {fileName && !error && (
        <p className="file-name">✅ {fileName}</p>
      )}
    </div>
  )
}

export default FileUpload