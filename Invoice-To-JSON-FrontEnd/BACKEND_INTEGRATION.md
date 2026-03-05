# Backend Integration Setup Guide

## Overview
This document explains how to connect the React frontend to the Spring Boot backend API.

## Backend API Endpoints

The backend provides the following endpoints:

### 1. Health Check
```
GET /api/invoice/health
```
Checks if the backend service is running and healthy.

**Response:**
```json
{
  "status": "UP",
  "service": "Invoice LLM Extraction API"
}
```

### 2. Extract from File
```
POST /api/invoice/extract
Content-Type: multipart/form-data

Parameters:
  file: (Binary) Invoice file (PDF, JPEG, PNG, TIFF, WebP, BMP)
```

**Supported File Types:**
- `application/pdf` (.pdf)
- `image/jpeg` (.jpg, .jpeg)
- `image/png` (.png)
- `image/tiff` (.tiff)
- `image/webp` (.webp)
- `image/bmp` (.bmp)

**Max File Size:** 10MB

**Response:**
```json
{
  "success": true,
  "data": {
    "id": null,
    "fileName": "invoice.pdf",
    "fileType": "application/pdf",
    "fileSize": 245000,
    "supplier": {
      "name": "ABC Traders",
      "gstin": "29ABCDE1234F1Z5",
      "address": "Bangalore, India",
      "phone": "+91-080-XXXX-XXXX"
    },
    "invoiceInfo": {
      "invoiceNumber": "INV-1023",
      "invoiceDate": "2026-03-05",
      "dueDate": "2026-03-20",
      "placeOfSupply": "Karnataka",
      "paymentTerms": "Net 30"
    },
    "items": [
      {
        "name": "Laptop",
        "hsnOrSac": "8471",
        "quantity": 2,
        "unitOfMeasure": "PCS",
        "rate": 50000,
        "amount": 100000
      }
    ],
    "tax": {
      "cgst": 0,
      "sgst": 0,
      "igst": 15300,
      "totalTax": 15300
    },
    "totals": {
      "subTotal": 102500,
      "otherCharges": 0,
      "grandTotal": 117800
    },
    "rawJson": "{ ... }",
    "uploadDate": "2026-03-06T10:30:00",
    "status": "PROCESSED"
  }
}
```

### 3. Extract from Text
```
POST /api/invoice/extract-from-text
Content-Type: application/json

Body:
{
  "text": "raw invoice text content..."
}
```

**Response:**
Same as `/extract` endpoint

---

## Frontend Setup

### 1. Environment Configuration

Create a `.env` file in the project root (if not exists):

```env
REACT_APP_API_URL=http://localhost:8080
NODE_ENV=development
```

### 2. API Service Functions

The `src/services/api.js` provides the following functions:

#### Check Health
```javascript
import { checkHealth } from '@/services/api'

const response = await checkHealth()
if (response.success) {
  console.log('Backend is healthy:', response.data)
}
```

#### Upload Invoice File
```javascript
import { uploadInvoice } from '@/services/api'

const response = await uploadInvoice(file)
if (response.success) {
  const invoiceData = response.data
  // Use extracted data
}
```

#### Extract from Text
```javascript
import { extractFromText } from '@/services/api'

const response = await extractFromText(rawText)
if (response.success) {
  const invoiceData = response.data
  // Use extracted data
}
```

---

## Running the Application

### Backend Setup (Spring Boot)

1. Configure the backend with:
   - Java 17+ (or as per your Spring Boot version)
   - Database (if applicable)
   - LLM API credentials (GROQ API key)

2. Start the backend server:
```bash
mvn spring-boot:run
# or
java -jar your-application.jar
```

The backend will run on `http://localhost:8080` by default.

### Frontend Setup (React + Vite)

1. Install dependencies:
```bash
npm install
```

2. If using custom backend URL, update `.env`:
```env
REACT_APP_API_URL=http://your-backend-url:8080
```

3. Start the development server:
```bash
npm run dev
```

The frontend will run on `http://localhost:5173` (Vite default)

---

## Features Implemented

### User Flow

1. **Upload Page** (`/upload`)
   - Drag & drop invoice file support
   - File type validation (PDF, images)
   - File size validation (max 10MB)
   - Preview of selected file

2. **Processing Page** (`/processing`)
   - Calls backend API to extract invoice data
   - Loading indicator during processing
   - Error handling with redirect to upload page

3. **Result Page** (`/result`)
   - Displays extracted supplier details
   - Shows invoice information
   - Tables with extracted items
   - JSON viewer for raw extracted data
   - Copy JSON button
   - Download CSV button
   - Back to upload button

### Error Handling

All API calls include:
- Request validation
- Response error handling
- User-friendly error messages
- Automatic fallback to sample data

---

## Troubleshooting

### Issue: "Failed to connect to backend"
**Solution:**
1. Ensure backend is running on `http://localhost:8080`
2. Check `REACT_APP_API_URL` in `.env`
3. Verify firewall isn't blocking the port
4. Check browser console for CORS issues

### Issue: "Unsupported file type"
**Solution:**
Only these file types are supported:
- PDF (.pdf)
- JPEG (.jpg, .jpeg)
- PNG (.png)
- TIFF (.tiff)
- WebP (.webp)
- BMP (.bmp)

### Issue: "File size exceeds 10MB limit"
**Solution:**
Reduce the file size or increase the limit in:
- Backend: `InvoiceController.java`
- Frontend: `FileUpload.jsx` and `Upload.jsx`

### Issue: CORS Errors
**Solution:**
Add CORS configuration to your Spring Boot application:

```java
@Configuration
public class CorsConfig implements WebMvcConfigurer {
    @Override
    public void addCorsMappings(CorsRegistry registry) {
        registry.addMapping("/api/**")
                .allowedOrigins("http://localhost:5173")
                .allowedMethods("GET", "POST", "PUT", "DELETE")
                .allowedHeaders("*");
    }
}
```

---

## Data Mapping

### Java Entity ↔ React Component

**Supplier Object:**
```javascript
{
  name: String,        // Supplier name
  gstin: String,       // GSTIN number
  address: String,     // Supplier address
  phone: String        // Contact number
}
```

**Invoice Info:**
```javascript
{
  invoiceNumber: String,
  invoiceDate: String,
  dueDate: String,
  placeOfSupply: String,
  paymentTerms: String
}
```

**Invoice Items:**
```javascript
{
  name: String,
  hsnOrSac: String,
  quantity: BigDecimal,
  unitOfMeasure: String,
  rate: BigDecimal,
  amount: BigDecimal
}
```

**Tax:**
```javascript
{
  cgst: BigDecimal,
  sgst: BigDecimal,
  igst: BigDecimal,
  totalTax: BigDecimal
}
```

**Totals:**
```javascript
{
  subTotal: BigDecimal,
  otherCharges: BigDecimal,
  grandTotal: BigDecimal
}
```

---

## Testing the Integration

### Using cURL

```bash
# Test health
curl -X GET http://localhost:8080/api/invoice/health

# Test with file
curl -X POST http://localhost:8080/api/invoice/extract \
  -F "file=@/path/to/invoice.pdf"

# Test with text
curl -X POST http://localhost:8080/api/invoice/extract-from-text \
  -H "Content-Type: application/json" \
  -d '{"text": "Invoice #1234..."}'
```

### Using Postman

1. Create a new POST request
2. URL: `http://localhost:8080/api/invoice/extract`
3. Body → form-data
4. Key: `file`, Value: Select your invoice file
5. Send

---

## Production Deployment

### Environment Variables (Production)

```env
REACT_APP_API_URL=https://api.yourdomain.com
NODE_ENV=production
```

### Build for Production

```bash
npm run build
```

This creates an optimized production build in the `dist/` folder.

### CORS Configuration for Production

Update backend CORS config with your production domain:
```java
.allowedOrigins("https://yourdomain.com")
```

---

## Support

For issues or questions about the integration, refer to the component files:
- `src/services/api.js` - API service functions
- `src/pages/Upload.jsx` - File upload page
- `src/pages/Processing.jsx` - Invoice processing
- `src/pages/Result.jsx` - Results display
