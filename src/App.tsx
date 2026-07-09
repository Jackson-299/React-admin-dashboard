// src/App.tsx
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import Signup from "./pages/auth/Signup";
import Signin from "./pages/auth/Signin";
import EmailOtp from "./pages/auth/EmailOtp";
import Dashboard from "./pages/dashboard/Dashboard";
 import ProtectedRoute from "./routes/ProtectedRoute";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* First page load lands on Signup, per project spec */}
        <Route path="/" element={<Navigate to="/register" replace />} />

        <Route path="/register" element={<Signup />} />
        <Route path="/verify-email" element={<EmailOtp />} />
        <Route path="/login" element={<Signin />} />

        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
          }
        />

        {/* Unknown paths fall back to Signup */}
        <Route path="*" element={<Navigate to="/register" replace />} />
      </Routes>
    </BrowserRouter>
  );
}