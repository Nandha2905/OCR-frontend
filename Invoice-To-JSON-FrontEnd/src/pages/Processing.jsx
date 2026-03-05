import { useEffect, useState } from "react"
import { useNavigate, useLocation } from "react-router-dom"
import { uploadInvoice } from "../services/api"
import Navbar from "../components/Navbar"
import Loader from "../components/Loader"

function Processing() {
  const navigate = useNavigate()
  const location = useLocation()
  const [error, setError] = useState(null)

  useEffect(() => {
    const processFile = async () => {
      try {
        const { file } = location.state || {}

        if (!file) {
          setError("No file provided for processing")
          setTimeout(() => {
            navigate("/upload")
          }, 2000)
          return
        }

        console.log("Starting invoice processing...", file.name)

        // Call the backend API
        const response = await uploadInvoice(file)

        if (!response.success) {
          setError(response.error || "Failed to process invoice")
          setTimeout(() => {
            navigate("/upload")
          }, 3000)
          return
        }

        console.log("Invoice processed successfully:", response.data)

        // Navigate to result with extracted data
        navigate("/result", { 
          state: { 
            invoiceData: response.data,
            fileName: file.name
          } 
        })

      } catch (err) {
        console.error("Processing error:", err)
        setError(err.message || "An error occurred while processing the invoice")
        setTimeout(() => {
          navigate("/upload")
        }, 3000)
      }
    }

    processFile()
  }, [location, navigate])

  if (error) {
    return (
      <div>
        <Navbar />
        <div className="processing-page">
          <h2>⚠️ Processing Error</h2>
          <p>{error}</p>
          <p>Redirecting to upload page...</p>
          <Loader />
        </div>
      </div>
    )
  }

  return (
    <div>
      <Navbar />

      <div className="processing-page">
        <h2>Processing Invoice</h2>
        <p>Please wait while we extract data from your invoice...</p>
        <Loader />
      </div>
    </div>
  )
}

export default Processing