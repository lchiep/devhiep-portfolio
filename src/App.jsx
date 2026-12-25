import { BrowserRouter, Routes, Route } from "react-router-dom"

import Home from "./pages/Home"
import Admin from "./pages/Admin"
import Login from "./pages/Login"

import ProtectedRoute from "./components/ProtectedRoute"

function App() {
  return (
    <BrowserRouter>
      <Routes>

        {/* Public routes */}
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />

        {/* Admin dashboard */}
        <Route
          path="/admin"
          element={
            <ProtectedRoute>
              <Admin />
            </ProtectedRoute>
          }
        />

        {/* Admin Projects: mở thẳng tab Projects của dashboard */}
        <Route
          path="/admin/projects"
          element={
            <ProtectedRoute>
              <Admin initialTab="projects" />
            </ProtectedRoute>
          }
        />

      </Routes>
    </BrowserRouter>
  )
}

export default App
