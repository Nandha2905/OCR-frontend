# Complete Integration Guide with Examples

## 📖 Table of Contents
1. Backend Setup
2. Frontend Setup
3. API Integration Examples
4. Complete User Flow
5. Troubleshooting

---

## 🖥️ Backend Setup (Spring Boot)

### 1. Create InvoiceController.java
Your backend already has the controller provided. Key endpoints:

```java
@RestController
@RequestMapping("/api/invoice")
public class InvoiceController {
    
    // GET /api/invoice/health
    @GetMapping("/health")
    public ResponseEntity<Map<String, String>> health() {
        return ResponseEntity.ok(Map.of(
            "status", "UP",
            "service", "Invoice LLM Extraction API"
        ));
    }
    
    // POST /api/invoice/extract
    @PostMapping(value = "/extract", consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
    public ResponseEntity<ApiResponse<InvoiceDocument>> extractFromFile(
            @RequestParam("file") MultipartFile file) {
        // Implementation extracts text, calls LLM, returns InvoiceDocument
    }
    
    // POST /api/invoice/extract-from-text
    @PostMapping("/extract-from-text")
    public ResponseEntity<ApiResponse<InvoiceDocument>> extractFromText(
            @RequestBody Map<String, String> body) {
        // Implementation sends raw text to LLM, returns results
    }
}
```

### 2. Add CorsConfig.java
```java
@Configuration
public class CorsConfig implements WebMvcConfigurer {
    @Override
    public void addCorsMappings(CorsRegistry registry) {
        registry.addMapping("/api/**")
                .allowedOrigins("http://localhost:5173")
                .allowedMethods("GET", "POST", "PUT", "DELETE")
                .allowedHeaders("*")
                .allowCredentials(true)
                .maxAge(3600);
    }
}
```

### 3. Start Backend
```bash
mvn spring-boot:run
# Backend runs on http://localhost:8080
```

---

## 🎨 Frontend Setup (React + Vite)

### 1. Configure Environment
**File: `.env`**
```env
REACT_APP_API_URL=http://localhost:8080
NODE_ENV=development
```

### 2. API Service Layer
**File: `src/services/api.js`** (Already configured)

```javascript
const API_BASE_URL = process.env.REACT_APP_API_URL || "http://localhost:8080"
const API_ENDPOINT = `${API_BASE_URL}/api/invoice`

export async function uploadInvoice(file) {
  const formData = new FormData()
  formData.append("file", file)
  
  const response = await fetch(`${API_ENDPOINT}/extract`, {
    method: "POST",
    body: formData
  })
  
  return await response.json()
}
```

### 3. Start Frontend
```bash
npm install
npm run dev
# Frontend runs on http://localhost:5173
```

---

## 🔌 API Integration Examples

### Example 1: Simple File Upload
```javascript
import { uploadInvoice } from '@/services/api'

async function handleFileUpload(file) {
  try {
    const response = await uploadInvoice(file)
    
    if (response.success) {
      console.log('Extracted data:', response.data)
      // Use the data: response.data.supplier, response.data.items, etc.
    } else {
      console.error('Extraction failed:', response.error)
    }
  } catch (error) {
    console.error('Upload error:', error)
  }
}
```

### Example 2: Text Extraction
```javascript
import { extractFromText } from '@/services/api'

async function extractInvoiceFromText(rawText) {
  try {
    const response = await extractFromText(rawText)
    
    if (response.success) {
      const { supplier, invoiceInfo, items } = response.data
      // Process extracted data
    }
  } catch (error) {
    console.error('Error:', error)
  }
}
```

### Example 3: Error Handling
```javascript
async function safeUpload(file) {
  try {
    // Validate file
    if (!file) throw new Error('No file selected')
    if (file.size > 10 * 1024 * 1024) throw new Error('File too large')
    
    // Upload
    const response = await uploadInvoice(file)
    
    if (!response.success) {
      throw new Error(response.error)
    }
    
    return response.data
    
  } catch (error) {
    console.error('Upload failed:', error.message)
    // Show user-friendly error message
    return null
  }
}
```

---

## 📱 Complete User Flow

### Flow Diagram

```
┌─────────────────┐
│   Home Page     │
│  Click Upload   │
└────────┬────────┘
         │
         ▼
┌─────────────────────────────────────┐
│       Upload Page (/upload)         │
├─────────────────────────────────────┤
│ • Drag & Drop Zone                  │
│ • File Selection                    │
│ • File Validation                   │
│  - Type: PDF, JPEG, PNG, TIFF, etc  │
│  - Size: Max 10MB                   │
│ • Preview (for images)              │
│ [Cancel]         [Next]             │
└────────┬────────────────────────────┘
         │ User selects file
         │ User clicks Next
         ▼
┌─────────────────────────────────────┐
│   Processing Page (/processing)     │
├─────────────────────────────────────┤
│         Processing Invoice...       │
│                                     │
│          ⟳ Loading Spinner          │
│                                     │
│   API Call to:                      │
│   POST /api/invoice/extract         │
└────────┬────────────────────────────┘
         │ Backend processing
         │ • Extract text
         │ • Call LLM
         │ • Parse JSON
         │ • Return data
         ▼
┌─────────────────────────────────────┐
│      Result Page (/result)          │
├─────────────────────────────────────┤
│ Supplier Details                    │
│ • Name: ABC Traders                 │
│ • GSTIN: 29ABCDE1234F1Z5           │
│ • Address: Bangalore, India         │
│                                     │
│ Invoice Details                     │
│ • Invoice #: INV-1023               │
│ • Date: 2026-03-05                  │
│ • Due Date: 2026-03-20              │
│                                     │
│ Items Table                         │
│ ┌──────────────────────────────┐    │
│ │ Name │ HSN │ Qty │ Rate │ Amt│   │
│ ├──────────────────────────────┤    │
│ │ ...  │ ... │ ... │ ...  │ ...│   │
│ └──────────────────────────────┘    │
│                                     │
│ JSON Viewer (with scrollbar)        │
│ { "supplier": { ... }, ... }        │
│                                     │
│ [Copy JSON] [Download CSV]          │
│             [← Back to Upload]      │
└─────────────────────────────────────┘
```

### Step-by-Step Details

**Step 1: User Uploads File**
```javascript
// src/pages/Upload.jsx
const handleExtract = () => {
  navigate("/processing", { state: { file } })
}
```

**Step 2: Processing Page Calls Backend**
```javascript
// src/pages/Processing.jsx
useEffect(() => {
  const processFile = async () => {
    const { file } = location.state
    const response = await uploadInvoice(file)
    
    if (response.success) {
      navigate("/result", { 
        state: { 
          invoiceData: response.data,
          fileName: file.name
        } 
      })
    }
  }
  
  processFile()
}, [])
```

**Step 3: Result Page Displays Data**
```javascript
// src/pages/Result.jsx
const { invoiceData } = location.state || {}
const supplier = invoiceData?.supplier
const items = invoiceData?.items

return (
  <div className="result-page">
    <p>Name: {supplier?.name}</p>
    <p>GSTIN: {supplier?.gstin}</p>
    <DataTable items={items} />
  </div>
)
```

---

## 🧪 Testing Examples

### Test 1: Direct API Call (cURL)
```bash
# Windows
curl -X POST http://localhost:8080/api/invoice/extract ^
  -F "file=@C:\path\to\invoice.pdf"

# Linux/Mac
curl -X POST http://localhost:8080/api/invoice/extract \
  -F "file=@/path/to/invoice.pdf"
```

### Test 2: Using Postman
1. Create new POST request
2. URL: `http://localhost:8080/api/invoice/extract`
3. Body → form-data
4. Key: `file`, Value: Select invoice.pdf
5. Send
6. View response JSON

### Test 3: Using REST Client (VS Code)
**File: `test.http`**
```http
### Health Check
GET http://localhost:8080/api/invoice/health

### Extract from File
POST http://localhost:8080/api/invoice/extract
Content-Type: multipart/form-data; boundary=----WebKitFormBoundary

------WebKitFormBoundary
Content-Disposition: form-data; name="file"; filename="invoice.pdf"

< /path/to/invoice.pdf

------WebKitFormBoundary--

### Extract from Text
POST http://localhost:8080/api/invoice/extract-from-text
Content-Type: application/json

{
  "text": "Invoice #1234 from ABC Company dated 2026-03-05..."
}
```

---

## 🎯 Common Scenarios

### Scenario 1: Successful Upload
```
User Action: Upload invoice.pdf
   ↓
Frontend: Validates file
   ↓
Frontend: POST /api/invoice/extract
   ↓
Backend: Extracts text from PDF
   ↓
Backend: Sends to LLM (GROQ API)
   ↓
Backend: Parses JSON response
   ↓
Backend: Returns InvoiceDocument
   ↓
Frontend: Receives response
   ↓
Frontend: Navigate to /result
   ↓
Result: Display extracted data
   ↓
User: Sees invoice details, copies JSON, downloads CSV
```

### Scenario 2: File Validation Error
```
User Action: Select unsupported .doc file
   ↓
Frontend: Validates file type
   ↓
Frontend: Shows error: "Unsupported file type"
   ↓
User: Cannot click Next button
   ↓
User: Selects correct file type (PDF)
   ↓
Error clears, continues...
```

### Scenario 3: Backend Timeout
```
User Action: Click Next
   ↓
Frontend: POST /api/invoice/extract
   ↓
Backend: Processing takes too long
   ↓
Frontend: Timeout error
   ↓
Frontend: Shows error message on Processing page
   ↓
Frontend: Auto-redirect to Upload after 3 seconds
   ↓
User: Sees error, can retry
```

---

## 🔍 Response Data Structure

### Success Response
```json
{
  "success": true,
  "data": {
    "id": null,
    "fileName": "invoice.pdf",
    "fileType": "application/pdf",
    "fileSize": 256000,
    "supplier": {
      "name": "ABC Traders PVT LTD",
      "gstin": "29ABCDE1234F1Z5",
      "address": "123 Business Street, Bangalore, Karnataka 560001",
      "phone": "+91-080-40259999"
    },
    "invoiceInfo": {
      "invoiceNumber": "INV/2026/001234",
      "invoiceDate": "2026-03-05",
      "dueDate": "2026-03-20",
      "placeOfSupply": "Karnataka",
      "paymentTerms": "Net 30"
    },
    "items": [
      {
        "name": "Laptop Computer",
        "hsnOrSac": "8471",
        "quantity": 2,
        "unitOfMeasure": "PCS",
        "rate": 50000.00,
        "amount": 100000.00
      },
      {
        "name": "Mouse Wireless",
        "hsnOrSac": "8471",
        "quantity": 5,
        "unitOfMeasure": "PCS",
        "rate": 500.00,
        "amount": 2500.00
      }
    ],
    "tax": {
      "cgst": 0.00,
      "sgst": 0.00,
      "igst": 15300.00,
      "totalTax": 15300.00
    },
    "totals": {
      "subTotal": 102500.00,
      "otherCharges": 0.00,
      "grandTotal": 117800.00
    },
    "rawJson": "{\"supplier\": {...}, ...}",
    "uploadDate": "2026-03-06T10:30:45",
    "status": "PROCESSED"
  },
  "message": null
}
```

### Error Response
```json
{
  "success": false,
  "data": null,
  "message": "Unsupported file type: application/msword. Allowed: [application/pdf, image/jpeg, ...]"
}
```

---

## 📊 Real-World Example

### Complete Component Example
```jsx
// src/pages/Upload.jsx - Complete Example

import { useState } from "react"
import { useNavigate } from "react-router-dom"

export function UploadPage() {
  const [file, setFile] = useState(null)
  const [error, setError] = useState("")
  const navigate = useNavigate()

  const handleFileSelect = (selectedFile) => {
    // Validate
    if (!selectedFile) return
    
    const maxSize = 10 * 1024 * 1024
    if (selectedFile.size > maxSize) {
      setError(`File too large: ${(selectedFile.size / 1024 / 1024).toFixed(2)}MB`)
      return
    }

    // Set state
    setFile(selectedFile)
    setError("")
  }

  const handleExtract = () => {
    if (!file) {
      setError("Please select a file")
      return
    }

    // Navigate and pass file
    navigate("/processing", { state: { file } })
  }

  return (
    <div className="upload-page">
      <h2>Upload Invoice</h2>
      
      <input 
        type="file" 
        accept=".pdf,.jpg,.jpeg,.png"
        onChange={(e) => handleFileSelect(e.target.files[0])}
      />

      {error && <p className="error">{error}</p>}
      
      {file && <p className="success">✓ {file.name}</p>}

      <button 
        onClick={handleExtract}
        disabled={!file || error}
      >
        Extract Invoice
      </button>
    </div>
  )
}
```

---

## 🎓 Learning Resources

### API Documentation
- [Spring Boot REST Controller](https://spring.io/guides/gs/rest-service/)
- [Multipart File Upload in Spring](https://spring.io/guides/gs/uploading-files/)
- [CORS in Spring Boot](https://spring.io/guides/gs/handling-form-submission/)

### React Integration
- [React Router Navigation](https://reactrouter.com/docs/en/v6)
- [React Hooks: useState, useEffect](https://react.dev/reference/react)
- [Fetch API](https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API)

---

## 🎉 Success!

You now have:
- ✅ Backend API endpoints documented
- ✅ Frontend components configured
- ✅ API integration layer (api.js)
- ✅ Complete user flow
- ✅ Error handling
- ✅ Data display and export

**Ready to deploy!**

---

**Version**: 1.0
**Last Updated**: March 6, 2026
