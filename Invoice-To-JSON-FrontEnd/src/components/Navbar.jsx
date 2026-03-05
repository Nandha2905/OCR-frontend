import { Link } from "react-router-dom"

function Navbar() {

  return (
    <nav className="navbar">

      <div className="nav-left">
        <h2>📄 Invoice to JSON</h2>
      </div>

      <div className="nav-right">

        <Link to="/">Home</Link>

        <Link to="/upload">Upload Invoice</Link>

      </div>

    </nav>
  )
}

export default Navbar