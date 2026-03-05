import { BrowserRouter, Routes, Route } from "react-router-dom"
import Home from "./pages/Home"
import Upload from "./pages/Upload"
import Processing from "./pages/Processing"
import Result from "./pages/Result"
import Error from "./pages/Error"
import Login from "./pages/login"
import AdminDashboard from "./pages/AdminDashboard"
import StaffDashboard from "./pages/StaffDashboard"

function App() {
  return (
    <BrowserRouter>
      <Routes>

        <Route path="/" element={<Home />} />

        <Route path="/login" element={<Login />} />

        <Route path="/admin" element={<AdminDashboard />} />

        <Route path="/staff" element={<StaffDashboard />} />

        <Route path="/upload" element={<Upload />} />

        <Route path="/processing" element={<Processing />} />

        <Route path="/result" element={<Result />} />

        <Route path="/error" element={<Error />} />

      </Routes>
    </BrowserRouter>
  )
}

export default App