import { useEffect } from "react"
import { useNavigate } from "react-router-dom"
import Navbar from "../components/Navbar"

function StaffDashboard() {

  const navigate = useNavigate()

  useEffect(() => {
    const role = localStorage.getItem("role")

    if(role !== "STAFF"){
      navigate("/login")
    }
  }, [])

  const username = localStorage.getItem("username")

  function goUpload(){
    navigate("/upload")
  }

  return (
    <div>
      <Navbar />

      <div className="staff-dashboard">

        <h2>Staff Dashboard</h2>

        <p>Welcome, {username}</p>

        <div className="staff-actions">

          <button onClick={goUpload}>
            Upload Invoice
          </button>

        </div>

      </div>
    </div>
  )
}

export default StaffDashboard