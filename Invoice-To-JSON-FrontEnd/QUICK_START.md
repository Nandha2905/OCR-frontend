# Quick Start Guide - Frontend to Backend Integration

## Prerequisites
- **Backend**: Spring Boot application running on `http://localhost:8080`
- **Frontend**: React + Vite development server on `http://localhost:5173`
- **Node.js**: v16+ installed

## Step-by-Step Setup

### Step 1: Configure Environment
```bash
cd Invoice-To-JSON-FrontEnd

# Create .env file
echo REACT_APP_API_URL=http://localhost:8080 > .env
```

### Step 2: Install Dependencies
```bash
npm install
```

### Step 3: Start Development Server
```bash
npm run dev
```
Frontend will be available at `http://localhost:5173`

### Step 4: Ensure Backend is Running
Make sure your Spring Boot backend is running on `http://localhost:8080`

```bash
# Test backend health
curl http://localhost:8080/api/invoice/health
# Expected response: {"status":"UP","service":"Invoice LLM Extraction API"}
```

---

## Complete User Flow

### 1. Home Page → Dashboard
- User logs in or navigates to dashboard
- Click "Upload Invoice" button

### 2. Upload Page (`/upload`)
- **Drag & Drop**: Drag invoice file to upload zone
- **Or Click**: Click to select file from computer
- **Validation**: 
  - ✅ File types: PDF, JPEG, PNG, TIFF, WebP, BMP
  - ✅ Max size: 10MB
  - ✅ Shows preview for image files
- **Click Next**: Proceed to processing

### 3. Processing Page (`/processing`)
- Automatic API call: `POST /api/invoice/extract`
- Shows loading spinner
- Backend extracts text from file
- LLM processes and extracts structured data
- Redirects to results page automatically
- **Error Handling**: If extraction fails, shows error and redirects to upload

### 4. Result Page (`/result`)
- **Supplier Details**: Name, GSTIN, Address, Phone
- **Invoice Details**: Invoice #, Date, Due Date, Place of Supply
- **Items Table**: Products/services with HSN, Qty, Rate, Amount
- **Tax Breakdown**: CGST, SGST, IGST
- **Totals**: Subtotal, Other Charges, Grand Total
- **JSON Viewer**: Full extracted JSON response
- **Actions**:
  - 📋 Copy JSON to clipboard
  - 📥 Download as CSV
  - ← Back to Upload

---

## API Implementation Details

### File Upload Flow
```
1. User selects file
   ↓
2. Frontend validates file
   ↓
3. POST /api/invoice/extract (multipart/form-data)
   ↓
4. Backend extracts text using OCR/PDF parser
   ↓
5. Send raw text to LLM (GROQ API)
   ↓
6. LLM returns structured JSON
   ↓
7. Map JSON to InvoiceDocument entity
   ↓
8. Return extracted data to frontend
   ↓
9. Display in React Result page
```

### API Response Structure
```json
{
  "success": true,
  "data": {
    "supplier": { ... },
    "invoiceInfo": { ... },
    "items": [ ... ],
    "tax": { ... },
    "totals": { ... },
    "rawJson": "{ ... }",
    "uploadDate": "2026-03-06T10:30:00",
    "status": "PROCESSED"
  }
}
```

---

## Code Changes Summary

### Modified Files:
1. **src/services/api.js** - Complete rewrite with proper backend integration
2. **src/pages/Upload.jsx** - Enhanced validation and error handling
3. **src/pages/Processing.jsx** - Now calls backend API with actual processing
4. **src/pages/Result.jsx** - Displays real extracted data, supports CSV export
5. **src/components/FileUpload.jsx** - Added file validation

### New Files:
1. **.env.example** - Environment configuration template
2. **BACKEND_INTEGRATION.md** - Comprehensive integration guide (this document)

---

## Testing the Integration

### Test 1: Health Check
```bash
curl -X GET http://localhost:8080/api/invoice/health
```
Expected: `{"status":"UP","service":"Invoice LLM Extraction API"}`

### Test 2: Upload Sample Invoice
```bash
curl -X POST http://localhost:8080/api/invoice/extract \
  -F "file=@sample_invoice.pdf"
```
Expected: JSON with extracted invoice data

### Test 3: Extract from Text
```bash
curl -X POST http://localhost:8080/api/invoice/extract-from-text \
  -H "Content-Type: application/json" \
  -d '{"text":"Invoice #1234 from ABC Company..."}'
```

---

## Common Issues & Solutions

### Issue: CORS Error (Access to XMLHttpRequest blocked)
```js
// Error message: 
// Access to XMLHttpRequest at 'http://localhost:8080/api/invoice/extract' 
// from origin 'http://localhost:5173' has been blocked by CORS policy
```

**Solution**: Add CORS configuration to Spring Boot backend
```java
@Configuration
public class CorsConfig implements WebMvcConfigurer {
    @Override
    public void addCorsMappings(CorsRegistry registry) {
        registry.addMapping("/api/**")
                .allowedOrigins("http://localhost:5173")
                .allowedMethods("*")
                .allowedHeaders("*");
    }
}
```

### Issue: Backend Not Responding
```js
// Error: "Failed to connect to backend"
```

**Solution**:
1. Check if backend is running: `curl http://localhost:8080/api/invoice/health`
2. Verify port 8080 is not blocked by firewall
3. Check `.env` file has correct URL
4. Restart both services

### Issue: File Upload Fails
```js
// Error: "Unsupported file type"
```

**Solution**:
- Only these formats are supported: PDF, JPEG, PNG, TIFF, WebP, BMP
- Max file size: 10MB
- Check file type on your system

### Issue: Extraction Returns Sample Data
```js
// If backend returns sample data instead of real extraction
```

**Reason**: Backend API endpoints not properly implemented or LLM service issue

**Solution**:
1. Verify LLM (GROQ API) credentials in backend
2. Check backend logs for "LlmService" errors
3. Test extraction directly via curl/Postman

---

## Environment Variables Reference

### Development (.env)
```env
# Backend API URL (default: http://localhost:8080)
REACT_APP_API_URL=http://localhost:8080

# Node environment
NODE_ENV=development
```

### Production (.env.production)
```env
# Your production backend URL
REACT_APP_API_URL=https://api.yourdomain.com

# Node environment
NODE_ENV=production
```

---

## Performance Tips

1. **Optimize Images**: Compress invoice images before upload for faster processing
2. **Monitor Network**: Check browser DevTools → Network tab for API calls
3. **Caching**: Response is not cached, each upload triggers new processing
4. **Large Files**: Files >5MB may take longer to process

---

## Next Steps

1. ✅ Set up backend on localhost:8080
2. ✅ Configure .env with API URL
3. ✅ Run `npm install && npm run dev`
4. ✅ Test health endpoint
5. ✅ Upload a test invoice
6. ✅ Verify data extraction works
7. ✅ Test CSV export functionality

---

## Support Resources

- **Backend API**: [BACKEND_INTEGRATION.md](./BACKEND_INTEGRATION.md)
- **React Components**: Check component comments in `/src`
- **API Service**: See [src/services/api.js](./src/services/api.js)

---

**Last Updated**: March 6, 2026
**Status**: ✅ Integration Complete
