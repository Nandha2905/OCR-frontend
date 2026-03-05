import { useNavigate } from "react-router-dom"
import Navbar from "../components/Navbar"

function Error() {

  const navigate = useNavigate()

  function goHome() {
    navigate("/")
  }

  return (
    <div>
      <Navbar />

      <div className="error-page">
        <h2>Something went wrong</h2>

        <p>
          The invoice could not be processed. Please upload a valid invoice
          file and try again.
        </p>

        <button onClick={goHome}>
          Go Back Home
        </button>
      </div>
    </div>
  )
}

export default Error