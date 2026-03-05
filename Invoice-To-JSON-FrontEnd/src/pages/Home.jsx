import { useNavigate } from "react-router-dom"
import { useEffect } from "react"
import Navbar from "../components/Navbar"

function Home() {

  const navigate = useNavigate()

  useEffect(() => {
    // Redirect directly to upload page - no login required
    navigate("/upload")
  }, [])

  return (
    <div>
      <Navbar />

      <div className="home-container">
        <h1>AI Invoice OCR Extraction System</h1>
        <p>Loading upload page...</p>
      </div>

    </div>
  )
}

export default Home