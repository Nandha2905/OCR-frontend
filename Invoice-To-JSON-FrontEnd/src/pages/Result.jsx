import { useLocation, useNavigate } from "react-router-dom"
import Navbar from "../components/Navbar"
import DataTable from "../components/DataTable"
import JsonViewer from "../components/JsonViewer"

function Result() {
  const location = useLocation()
  const navigate = useNavigate()
  
  const { invoiceData, fileName } = location.state || {}

  // Fallback to sample data if no data provided
  const sampleData = {
    supplier: {
      name: "ABC Traders",
      gstin: "29ABCDE1234F1Z5",
      address: "Bangalore, India",
      phone: "+91-080-XXXX-XXXX"
    },
    invoiceInfo: {
      invoiceNumber: "INV-1023",
      invoiceDate: "2026-03-05",
      dueDate: "2026-03-20",
      placeOfSupply: "Karnataka"
    },
    items: [
      {
        name: "Laptop",
        hsnOrSac: "8471",
        quantity: 2,
        unitOfMeasure: "PCS",
        rate: 50000,
        amount: 100000
      },
      {
        name: "Mouse",
        hsnOrSac: "8471",
        quantity: 5,
        unitOfMeasure: "PCS",
        rate: 500,
        amount: 2500
      }
    ],
    tax: {
      cgst: 0,
      sgst: 0,
      igst: 15300,
      totalTax: 15300
    },
    totals: {
      subTotal: 102500,
      otherCharges: 0,
      grandTotal: 117800
    }
  }

  // Use extracted data or fallback to sample
  const displayData = invoiceData || sampleData
  const dataSource = invoiceData ? "Backend" : "Sample"

  function getSupplierInfo() {
    if (invoiceData?.supplier) {
      return invoiceData.supplier
    }
    return displayData.supplier
  }

  function getInvoiceInfo() {
    if (invoiceData?.invoiceInfo) {
      return invoiceData.invoiceInfo
    }
    return displayData.invoiceInfo
  }

  function getItems() {
    if (invoiceData?.items && Array.isArray(invoiceData.items)) {
      return invoiceData.items
    }
    return displayData.items
  }

  const supplier = getSupplierInfo()
  const invoiceInfo = getInvoiceInfo()
  const items = getItems()

  function copyJSON() {
    const jsonText = JSON.stringify(displayData, null, 2)
    navigator.clipboard.writeText(jsonText)
    alert("JSON copied to clipboard! ✅")
  }

  function downloadCSV() {
    try {
      const headers = [
        "Supplier Name",
        "GSTIN",
        "Address",
        "Phone",
        "Invoice Number",
        "Invoice Date",
        "Due Date",
        "Place Of Supply",
        "Item Name",
        "HSN/SAC",
        "Quantity",
        "Unit",
        "Rate",
        "Amount"
      ]

      const rows = (items || []).map(item =>
        [
          `"${supplier?.name || ''}"`,
          `"${supplier?.gstin || ''}"`,
          `"${supplier?.address || ''}"`,
          `"${supplier?.phone || ''}"`,
          `"${invoiceInfo?.invoiceNumber || ''}"`,
          `"${invoiceInfo?.invoiceDate || ''}"`,
          `"${invoiceInfo?.dueDate || ''}"`,
          `"${invoiceInfo?.placeOfSupply || ''}"`,
          `"${item.name || ''}"`,
          `"${item.hsnOrSac || item.hsn || ''}"`,
          item.quantity || '',
          `"${item.unitOfMeasure || 'PCS'}"`,
          item.rate || '',
          item.amount || ''
        ].join(",")
      )

      const csvContent = [headers.join(","), ...rows].join("\n")

      const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" })

      const link = document.createElement("a")
      const url = URL.createObjectURL(blob)
      
      link.setAttribute("href", url)
      link.setAttribute("download", `invoice_${supplier?.name || 'data'}_${new Date().getTime()}.csv`)
      link.style.visibility = "hidden"
      
      document.body.appendChild(link)
      link.click()
      document.body.removeChild(link)

      alert("CSV downloaded successfully! ✅")
    } catch (error) {
      console.error("CSV download error:", error)
      alert("Failed to download CSV: " + error.message)
    }
  }

  function handleGoBack() {
    navigate("/upload")
  }

  return (
    <div>
      <Navbar />

      <div className="result-page">
        <h2>📄 Extracted Invoice Data {dataSource !== "Backend" && `(${dataSource})`}</h2>

        {fileName && (
          <p style={{ color: '#667eea', marginBottom: '20px', fontSize: '14px', fontWeight: '600' }}>
            📁 File: {fileName}
          </p>
        )}

        <div className="supplier-section">
          <h3>👤 Supplier Details</h3>
          <p><strong>Name:</strong> {supplier?.name || 'N/A'}</p>
          <p><strong>GSTIN:</strong> {supplier?.gstin || 'N/A'}</p>
          <p><strong>Address:</strong> {supplier?.address || 'N/A'}</p>
          {supplier?.phone && <p><strong>Phone:</strong> {supplier.phone}</p>}
        </div>

        <div className="invoice-section">
          <h3>📋 Invoice Details</h3>
          <p><strong>Invoice Number:</strong> {invoiceInfo?.invoiceNumber || 'N/A'}</p>
          <p><strong>Invoice Date:</strong> {invoiceInfo?.invoiceDate || 'N/A'}</p>
          {invoiceInfo?.dueDate && <p><strong>Due Date:</strong> {invoiceInfo.dueDate}</p>}
          <p><strong>Place of Supply:</strong> {invoiceInfo?.placeOfSupply || 'N/A'}</p>
          {invoiceInfo?.paymentTerms && <p><strong>Payment Terms:</strong> {invoiceInfo.paymentTerms}</p>}
        </div>

        {items && items.length > 0 && (
          <DataTable items={items} />
        )}

        <JsonViewer data={displayData} />

        <div className="json-actions">
          <button className="copy-btn" onClick={copyJSON}>
            📋 Copy JSON
          </button>

          <button className="csv-btn" onClick={downloadCSV}>
            📥 Download CSV
          </button>

          <button 
            className="next-btn" 
            onClick={handleGoBack}
            style={{ background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' }}
          >
            ← Back to Upload
          </button>
        </div>
      </div>
    </div>
  )
}

export default Result