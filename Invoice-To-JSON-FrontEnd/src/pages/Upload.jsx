import { useState } from "react"
import { useNavigate } from "react-router-dom"
import Navbar from "../components/Navbar"
import InvoicePreview from "../components/InvoicePreview"

function Upload() {

  const [file, setFile] = useState(null)
  const [dragActive, setDragActive] = useState(false)
  const [error, setError] = useState("")

  const navigate = useNavigate()

  const ALLOWED_TYPES = [
    "application/pdf",
    "image/jpeg",
    "image/png",
    "image/tiff",
    "image/webp",
    "image/bmp"
  ]

  function validateFile(selectedFile) {
    setError("")

    if (!selectedFile) return false

    // Check file type
    if (!ALLOWED_TYPES.includes(selectedFile.type.toLowerCase())) {
      setError(`❌ Unsupported file type: ${selectedFile.type}. Allowed: PDF, JPEG, PNG, TIFF, WebP, BMP`)
      return false
    }

    // Check file size (max 10MB)
    const maxSize = 10 * 1024 * 1024 // 10MB
    if (selectedFile.size > maxSize) {
      setError(`❌ File size exceeds 10MB limit. Your file: ${(selectedFile.size / 1024 / 1024).toFixed(2)}MB`)
      return false
    }

    return true
  }

  function handleFileSelect(e) {
    const selectedFile = e.target.files[0]
    if (selectedFile && validateFile(selectedFile)) {
      setFile(selectedFile)
    } else {
      setFile(null)
    }
  }

  function handleDrop(e) {
    e.preventDefault()
    setDragActive(false)

    const droppedFile = e.dataTransfer.files[0]
    if (droppedFile && validateFile(droppedFile)) {
      setFile(droppedFile)
    } else {
      setFile(null)
    }
  }

  function handleDragOver(e) {
    e.preventDefault()
    setDragActive(true)
  }

  function handleDragLeave() {
    setDragActive(false)
  }

  function handleExtract() {
    if (!file) {
      setError("❌ Please select a file to continue")
      return
    }
    navigate("/processing", { state: { file } })
  }

  function handleCancel() {
    setFile(null)
    setError("")
    navigate("/")
  }

  return (
    <div>
      <Navbar />

      <div className="upload-wrapper">

        <div className="upload-card">

          <div className="upload-header">
            <span>📄 Upload Invoice</span>
          </div>

          <div
            className={`drop-zone ${dragActive ? "active" : ""}`}
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
            onDrop={handleDrop}
          >

            <p className="upload-icon">☁️</p>

            <p>Drag and drop invoice file</p>

            <label className="select-file">
              or click to select file
              <input
                type="file"
                accept=".pdf,.png,.jpg,.jpeg,.tiff,.webp,.bmp"
                onChange={handleFileSelect}
              />
            </label>

            {error && (
              <p style={{ color: '#ff6b6b', fontSize: '13px', marginTop: '15px', fontWeight: '600' }}>
                {error}
              </p>
            )}

            {file && !error && (
              <p className="file-name">✅ {file.name}</p>
            )}

            <p style={{ color: '#999', fontSize: '12px', marginTop: '15px' }}>
              Supported: PDF, JPEG, PNG, TIFF, WebP, BMP (Max 10MB)
            </p>

          </div>

          <div className="upload-actions">

            <button className="cancel-btn" onClick={handleCancel}>
              Cancel
            </button>

            <button
              className="next-btn"
              onClick={handleExtract}
              disabled={!file || error}
            >
              Next →
            </button>

          </div>

        </div>

        {file && !error && <InvoicePreview file={file} />}

      </div>
    </div>
  )
}

export default Upload