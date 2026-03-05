import { useEffect } from "react"
import { useNavigate } from "react-router-dom"
import Navbar from "../components/Navbar"

function AdminDashboard() {

  const navigate = useNavigate()

  useEffect(() => {
    const role = localStorage.getItem("role")

    if(role !== "ADMIN"){
      navigate("/login")
    }
  }, [])

  const username = localStorage.getItem("username")

  function goUpload(){
    navigate("/upload")
  }

  function goResults(){
    navigate("/result")
  }

  return (
    <div>
      <Navbar />

      <div className="admin-dashboard">

        <h2>Admin Dashboard</h2>

        <p>Welcome, {username}</p>

        <div className="admin-actions">

          <button onClick={goUpload}>
            Upload Invoice
          </button>

          <button onClick={goResults}>
            View Results
          </button>

        </div>

      </div>
    </div>
  )
}

export default AdminDashboard