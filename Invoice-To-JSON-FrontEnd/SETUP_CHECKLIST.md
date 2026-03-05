# 🚀 Backend Integration Checklist

## ✅ Frontend Setup (Already Done)

### Modified Files:
- [x] `src/services/api.js` - Complete backend integration
- [x] `src/pages/Upload.jsx` - Enhanced file upload
- [x] `src/pages/Processing.jsx` - Calls backend API
- [x] `src/pages/Result.jsx` - Displays real data
- [x] `src/components/FileUpload.jsx` - File validation

### New Configuration Files:
- [x] `.env.example` - Environment template
- [x] `BACKEND_INTEGRATION.md` - API documentation
- [x] `QUICK_START.md` - Quick start guide
- [x] `CorsConfig.java.example` - CORS setup
- [x] `INTEGRATION_SUMMARY.md` - Summary of all changes

---

## ⚙️ Backend Setup (Your Responsibility)

### Prerequisites:
- [ ] Java 17+ installed
- [ ] Spring Boot project created
- [ ] PostgreSQL/MySQL database (optional but recommended)
- [ ] GROQ API key obtained

### Backend Configuration:
- [ ] Add `CorsConfig.java` to your backend
- [ ] Configure database connection (if using)
- [ ] Set up GROQ API key in environment
- [ ] Implement/verify `/api/invoice/extract` endpoint
- [ ] Implement/verify `/api/invoice/extract-from-text` endpoint
- [ ] Implement/verify `/api/invoice/health` endpoint

### Dependencies (Ensure in pom.xml):
- [ ] Spring Boot Web Starter
- [ ] Spring Data JPA (if using database)
- [ ] Jackson for JSON processing
- [ ] Lombok (optional but helpful)
- [ ] PDF processing library (pdfbox, itext, etc.)
- [ ] OCR library (if processing images)
- [ ] HTTP client for LLM API calls

---

## 🔧 Running the Application

### Step 1: Start Backend
```bash
cd your-spring-boot-project

# Build
mvn clean package

# Run
java -jar target/your-app.jar
# or
mvn spring-boot:run

# Verify
curl http://localhost:8080/api/invoice/health
# Expected: {"status":"UP","service":"Invoice LLM Extraction API"}
```

### Step 2: Configure Frontend
```bash
cd Invoice-To-JSON-FrontEnd

# Create .env file
cat > .env << EOF
REACT_APP_API_URL=http://localhost:8080
NODE_ENV=development
EOF

# Install dependencies
npm install
```

### Step 3: Start Frontend
```bash
npm run dev
# Frontend will be at http://localhost:5173
```

---

## 📋 API Endpoints Summary

| Method | Endpoint | Purpose | File Type | Port |
|--------|----------|---------|-----------|------|
| GET | `/api/invoice/health` | Health check | N/A | 8080 |
| POST | `/api/invoice/extract` | Upload & extract | PDF, images | 8080 |
| POST | `/api/invoice/extract-from-text` | Text extraction | Raw text | 8080 |

---

## 🧪 Testing Workflow

### Phase 1: Backend Health
```bash
# Test 1: Health Check
curl -X GET http://localhost:8080/api/invoice/health

# Expected Response:
# {"status":"UP","service":"Invoice LLM Extraction API"}
```

### Phase 2: API Testing (Using cURL)
```bash
# Test 2: File Upload
curl -X POST http://localhost:8080/api/invoice/extract \
  -F "file=@/path/to/sample_invoice.pdf"

# Test 3: Text Extraction
curl -X POST http://localhost:8080/api/invoice/extract-from-text \
  -H "Content-Type: application/json" \
  -d '{"text":"Invoice details here..."}'
```

### Phase 3: Frontend Testing
```bash
# Open browser
http://localhost:5173

# Test flow:
# 1. Login/Dashboard
# 2. Click "Upload Invoice"
# 3. Select a test invoice file
# 4. Click "Next"
# 5. Wait for processing
# 6. Verify extracted data on results page
# 7. Test "Copy JSON" button
# 8. Test "Download CSV" button
```

---

## 🐛 Troubleshooting Checklist

### Backend Not Responding
- [ ] Is backend running? Check port 8080
- [ ] Run: `curl http://localhost:8080/api/invoice/health`
- [ ] Check backend console for errors
- [ ] Restart backend service
- [ ] Verify Java version: `java -version`

### CORS Errors
- [ ] Is `CorsConfig.java` added to backend?
- [ ] Check if `http://localhost:5173` is in allowed origins
- [ ] Verify `@Configuration` annotation on CorsConfig class
- [ ] Restart backend after adding CorsConfig

### File Upload Fails
- [ ] Check file type (PDF, JPEG, PNG, TIFF, WebP, BMP only)
- [ ] Check file size (max 10MB)
- [ ] Verify backend `/api/invoice/extract` endpoint exists
- [ ] Check backend logs for specific error

### Processing Takes Too Long
- [ ] Check backend logs for LLM API calls
- [ ] Verify GROQ API key is valid
- [ ] Check network connectivity
- [ ] Verify file size is reasonable (<5MB recommended)

### Wrong Data Extracted
- [ ] Verify invoice format is clear and legible
- [ ] Check if OCR library is properly configured (for images)
- [ ] Verify LLM prompt in backend is appropriate
- [ ] Check GROQ API has no rate limits

---

## 📊 Frontend Component Hierarchy

```
App
├── Navbar
│   └── Navigation links
│
├── Home Page
│   └── Upload Invoice Button
│
├── Login Page
│   └── Role selection (Admin/Staff)
│
├── Upload Page
│   ├── Upload Card
│   │   ├── Drop Zone
│   │   ├── Upload Actions
│   │   └── Preview
│   └── Navigation
│
├── Processing Page
│   ├── Loader
│   └── Backend API Call
│
└── Result Page
    ├── Supplier Section
    ├── Invoice Section
    ├── Data Table
    ├── JSON Viewer
    └── Export Actions
        ├── Copy JSON
        └── Download CSV
```

---

## 🔄 Data Transformation

```
Invoice File
    ↓
[POST /api/invoice/extract]
    ↓
Backend Processing:
1. Extract text (OCR/PDF parser)
2. Send to LLM (GROQ API)
3. Parse JSON response
4. Map to InvoiceDocument entity
    ↓
JSON Response with:
- supplier: { name, gstin, address, phone }
- invoiceInfo: { number, date, dueDate, ... }
- items: [ { name, hsn, qty, rate, ... } ]
- tax: { cgst, sgst, igst, total }
- totals: { subTotal, charges, grandTotal }
    ↓
React Frontend
    ↓
Display in Result Page
    ↓
User Actions:
- Copy JSON
- Download CSV
- Back to Upload
```

---

## 📚 Documentation Reference

| File | Purpose | Audience |
|------|---------|----------|
| `QUICK_START.md` | 5-minute setup | Developers |
| `BACKEND_INTEGRATION.md` | Complete API docs | Developers/DevOps |
| `CorsConfig.java.example` | CORS configuration | Backend developers |
| `INTEGRATION_SUMMARY.md` | Change summary | Project managers |
| This file | Setup checklist | Everyone |

---

## 🎯 Success Criteria

- [ ] Backend health check returns 200 OK
- [ ] File upload completes without errors
- [ ] Extracted data displays in result page
- [ ] JSON copy button works
- [ ] CSV export creates valid file
- [ ] Error handling works (correct redirects)
- [ ] All buttons are clickable and functional
- [ ] UI looks professional (modern styling applied)
- [ ] No CORS errors in browser console
- [ ] No 404 errors for API endpoints

---

## 🚀 Production Deployment Checklist

### Before Deploying:
- [ ] Test all features in development
- [ ] Update `.env` with production API URL
- [ ] Run `npm run build` to create optimized build
- [ ] Test production build locally
- [ ] Update backend CORS allowed origins
- [ ] Enable HTTPS on both frontend and backend
- [ ] Set up CI/CD pipeline (optional)
- [ ] Configure database backups
- [ ] Set up monitoring and logging

### Deployment:
- [ ] Deploy backend to production server
- [ ] Deploy frontend build to CDN/hosting
- [ ] Verify health endpoints
- [ ] Test file upload with production data
- [ ] Monitor logs for errors
- [ ] Set up alerts for failures

---

## 📞 Support Resources

### For Frontend Issues:
- Check `src/services/api.js` for API functions
- Check `src/components/` for component implementation
- Review browser console for JavaScript errors
- Use Chrome DevTools → Network tab

### For Backend Integration Issues:
- Review `BACKEND_INTEGRATION.md`
- Check `CorsConfig.java.example`
- Verify backend endpoints match API docs
- Test with cURL before testing in browser

### For Data Issues:
- Check JSON structure matches expected format
- Verify LLM response format
- Check data mapping in backend
- Test with sample data first

---

## ✨ Pro Tips

1. **Development**: Use VS Code REST Client extension to test APIs
2. **Debugging**: Add console.logs in api.js to trace API calls
3. **Testing**: Start with PDF files (more reliable OCR)
4. **Performance**: Test with files <2MB for faster processing
5. **Monitoring**: Check browser DevTools Network tab for API calls

---

## 🎉 Ready to Go!

Once you've completed all steps above, your Invoice-to-JSON system will be fully operational!

**Good luck! 🚀**

---

**Last Updated**: March 6, 2026
**Status**: ✅ Complete
**Version**: 1.0
