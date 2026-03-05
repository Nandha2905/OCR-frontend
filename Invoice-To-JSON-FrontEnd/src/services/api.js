// src/api.js

// ───────────────────────────────────────────────────────────────
// Backend API Configuration
// ───────────────────────────────────────────────────────────────
const API_BASE_URL = import.meta.env.REACT_APP_API_URL || "http://localhost:8080";const API_ENDPOINT = `${API_BASE_URL}/api/invoice`;

// ───────────────────────────────────────────────────────────────
// HEALTH CHECK
// ───────────────────────────────────────────────────────────────
export async function checkHealth() {
  try {
    const response = await fetch(`${API_ENDPOINT}/health`, {
      method: "GET",
      headers: { "Content-Type": "application/json" }
    });

    if (!response.ok) throw new Error(`Health check failed: ${response.statusText}`);

    const data = await response.json();
    return { success: true, data };
  } catch (error) {
    console.error("Health check error:", error);
    return { success: false, error: error.message || "Failed to connect to backend" };
  }
}

// ───────────────────────────────────────────────────────────────
// UPLOAD FILE AND EXTRACT
// ───────────────────────────────────────────────────────────────
export async function uploadInvoice(file) {
  try {
    if (!file) throw new Error("No file provided");

    const allowedTypes = [
      "application/pdf",
      "image/jpeg",
      "image/png",
      "image/tiff",
      "image/webp",
      "image/bmp"
    ];

    if (!allowedTypes.includes(file.type.toLowerCase())) {
      throw new Error(`Unsupported file type: ${file.type}. Allowed: ${allowedTypes.join(", ")}`);
    }

    const formData = new FormData();
    formData.append("file", file);

    console.log(`Uploading invoice: ${file.name} (${file.size} bytes)`);

    const response = await fetch(`${API_ENDPOINT}/extract`, {
      method: "POST",
      body: formData
      // Don't set Content-Type header; browser handles it with boundary
    });

    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(errorData.message || `Upload failed: ${response.statusText}`);
    }

    const data = await response.json();
    if (!data.success) throw new Error(data.message || "Invoice extraction failed");

    console.log("Invoice processed successfully:", data.data);
    return data;
  } catch (error) {
    console.error("Upload error:", error);
    return { success: false, error: error.message || "Failed to upload invoice" };
  }
}

// ───────────────────────────────────────────────────────────────
// EXTRACT FROM RAW TEXT
// ───────────────────────────────────────────────────────────────
export async function extractFromText(rawText) {
  try {
    if (!rawText || rawText.trim().length === 0) throw new Error("Text cannot be empty");

    console.log(`Processing raw text (${rawText.length} chars)`);

    const response = await fetch(`${API_ENDPOINT}/extract-from-text`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ text: rawText })
    });

    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(errorData.message || `Extraction failed: ${response.statusText}`);
    }

    const data = await response.json();
    if (!data.success) throw new Error(data.message || "Text extraction failed");

    console.log("Text processed successfully:", data.data);
    return data;
  } catch (error) {
    console.error("Text extraction error:", error);
    return { success: false, error: error.message || "Failed to extract from text" };
  }
}

// ───────────────────────────────────────────────────────────────
// HELPER FUNCTIONS
// ───────────────────────────────────────────────────────────────
export function getApiUrl() {
  return API_ENDPOINT;
}

export function setApiUrl(url) {
  console.warn("Custom API URL set to:", url);
}