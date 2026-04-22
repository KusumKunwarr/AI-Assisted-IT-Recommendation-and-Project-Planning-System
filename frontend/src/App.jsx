import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import Home          from "./pages/Home";
import Login         from "./pages/Login";
import Questionnaire from "./pages/Questionnaire";
import Dashboard     from "./pages/Dashboard";
import AdminDashboard from "./pages/AdminDashboard";

// ── Guard: only lets admin through ──────────────────────────────────────────
function AdminRoute({ children }) {
  const isAdmin = localStorage.getItem("adminLoggedIn") === "true";
  return isAdmin ? children : <Navigate to="/login" replace />;
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/"              element={<Home />} />
        <Route path="/login"         element={<Login />} />
        <Route path="/questionnaire" element={<Questionnaire />} />
        <Route path="/dashboard"     element={<Dashboard />} />

        {/* Admin route — redirects to /login if not authenticated */}
        <Route
          path="/admin"
          element={
            <AdminRoute>
              <AdminDashboard />
            </AdminRoute>
          }
        />
      </Routes>
    </BrowserRouter>
  );
}