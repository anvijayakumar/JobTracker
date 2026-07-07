import { Routes, Route, Navigate } from "react-router-dom"

import LoginPage from "./pages/auth/LoginPage"
import SignupPage from "./pages/auth/SignupPage"

import DashboardPage from "./pages/dashboard/DashboardPage"
import JobsPage from "./pages/dashboard/JobsPage"
import AnalyticsPage from "./pages/dashboard/AnalyticsPage"
import ResumePage from "./pages/dashboard/ResumePage"

import ProtectedRoute from "./routes/ProtectedRoute"
import PublicRoute from "./routes/PublicRoute"

function App() {

  return (
    <Routes>

      <Route
        path="/"
        element={<Navigate to="/dashboard" />}
      />

      {/* PUBLIC ROUTES */}

      <Route
        path="/login"
        element={
          <PublicRoute>
            <LoginPage />
          </PublicRoute>
        }
      />

      <Route
        path="/signup"
        element={
          <PublicRoute>
            <SignupPage />
          </PublicRoute>
        }
      />

      {/* PROTECTED ROUTES */}

      <Route
        path="/dashboard"
        element={
          <ProtectedRoute>
            <DashboardPage />
          </ProtectedRoute>
        }
      />

      <Route
        path="/jobs"
        element={
          <ProtectedRoute>
            <JobsPage />
          </ProtectedRoute>
        }
      />

      <Route
        path="/analytics"
        element={
          <ProtectedRoute>
            <AnalyticsPage />
          </ProtectedRoute>
        }
      />

      <Route
        path="/resume"
        element={
          <ProtectedRoute>
            <ResumePage />
          </ProtectedRoute>
        }
      />

    </Routes>
  )
}

export default App