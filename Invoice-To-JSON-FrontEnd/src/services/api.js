// Backend API Configuration
const API_BASE_URL = process.env.REACT_APP_API_URL || "http://localhost:8080"
const API_ENDPOINT = `${API_BASE_URL}/api/invoice`

// ===== HEALTH CHECK =====
/**
 * Check backend service health status
 * @returns {Promise<Object>} Health status response
 */
export async function checkHealth() {
  try {
    const response = await fetch(`${API_ENDPOINT}/health`, {
      method: "GET",
      headers: {
        "Content-Type": "application/json"
      }
    })

    if (!response.ok) {
      throw new Error(`Health check failed: ${response.statusText}`)
    }

    const data = await response.json()
    return {
      success: true,
      data: data
    }
  } catch (error) {
    console.error("Health check error:", error)
    return {
      success: false,
      error: error.message || "Failed to connect to backend"
    }
  }
}

// ===== EXTRACT FROM FILE =====
/**
 * Upload invoice file and extract data
 * Supports: PDF, JPEG, PNG, TIFF, WebP, BMP
 * @param {File} file - Invoice file to process
 * @returns {Promise<Object>} Extracted invoice data
 */
export async function uploadInvoice(file) {
  try {
    // Validate file
    if (!file) {
      throw new Error("No file provided")
    }

    const allowedTypes = [
      "application/pdf",
      "image/jpeg",
      "image/png",
      "image/tiff",
      "image/webp",
      "image/bmp"
    ]

    if (!allowedTypes.includes(file.type.toLowerCase())) {
      throw new Error(
        `Unsupported file type: ${file.type}. Allowed: ${allowedTypes.join(", ")}`
      )
    }

    const formData = new FormData()
    formData.append("file", file)

    console.log(`Uploading invoice: ${file.name} (${file.size} bytes)`)

    const response = await fetch(`${API_ENDPOINT}/extract`, {
      method: "POST",
      body: formData
      // Note: Don't set Content-Type header; browser will set it with boundary
    })

    if (!response.ok) {
      const errorData = await response.json()
      throw new Error(errorData.message || `Upload failed: ${response.statusText}`)
    }

    const data = await response.json()
    
    if (!data.success) {
      throw new Error(data.message || "Invoice extraction failed")
    }

    console.log("Invoice processed successfully:", data.data)
    return data
  } catch (error) {
    console.error("Upload error:", error)
    return {
      success: false,
      error: error.message || "Failed to upload invoice"
    }
  }
}

// ===== EXTRACT FROM TEXT =====
/**
 * Extract invoice data from raw text
 * @param {string} rawText - Raw invoice text
 * @returns {Promise<Object>} Extracted invoice data
 */
export async function extractFromText(rawText) {
  try {
    if (!rawText || rawText.trim().length === 0) {
      throw new Error("Text cannot be empty")
    }

    console.log(`Processing raw text (${rawText.length} characters)`)

    const response = await fetch(`${API_ENDPOINT}/extract-from-text`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        text: rawText
      })
    })

    if (!response.ok) {
      const errorData = await response.json()
      throw new Error(errorData.message || `Extraction failed: ${response.statusText}`)
    }

    const data = await response.json()

    if (!data.success) {
      throw new Error(data.message || "Text extraction failed")
    }

    console.log("Text processed successfully:", data.data)
    return data
  } catch (error) {
    console.error("Text extraction error:", error)
    return {
      success: false,
      error: error.message || "Failed to extract from text"
    }
  }
}

// ===== HELPER FUNCTIONS =====

/**
 * Get the current backend API URL
 * @returns {string} API base URL
 */
export function getApiUrl() {
  return API_ENDPOINT
}

/**
 * Set custom backend API URL
 * @param {string} url - Custom API URL
 */
export function setApiUrl(url) {
  // Note: In production, use environment variables instead
  // This is for development/testing purposes only
  console.warn("Custom API URL set to:", url)
}