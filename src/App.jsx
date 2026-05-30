import { Routes, Route } from "react-router-dom"

import Dashboard from "./pages/dashboard/Dashboard"
import Home from "./pages/home/Home"
import AIChat from "./pages/aichat/AIChat"
import MockInterview from "./pages/mockinterview/MockInterview"
import Quiz from "./pages/quiz/Quiz"
import Analytics from "./pages/analytics/Analytics"
import History from "./pages/history/History"
import Resume from "./pages/resume/Resume"
import Roadmap from "./pages/roadmap/Roadmap"
import Login from "./pages/login/Login"
import Signup from "./pages/signup/Signup"
import ProtectedRoute
from "./components/ProtectedRoute"
import MainLayout from "./layouts/MainLayout"

function App() {
  return (
<Routes>

  {/* HOME */}

  <Route
    path="/"
    element={
      <ProtectedRoute>
        <MainLayout>
          <Home />
        </MainLayout>
      </ProtectedRoute>
    }
  />

  {/* AI CHAT */}

  <Route
    path="/aichat"
    element={
      <ProtectedRoute>
        <MainLayout>
          <AIChat />
        </MainLayout>
      </ProtectedRoute>
    }
  />

  {/* MOCK INTERVIEW */}

  <Route
    path="/mockinterview"
    element={
      <ProtectedRoute>
        <MainLayout>
          <MockInterview />
        </MainLayout>
      </ProtectedRoute>
    }
  />

  {/* QUIZ */}

  <Route
    path="/quiz"
    element={
      <ProtectedRoute>
        <MainLayout>
          <Quiz />
        </MainLayout>
      </ProtectedRoute>
    }
  />

  {/* ANALYTICS */}

  <Route
    path="/analytics"
    element={
      <ProtectedRoute>
        <MainLayout>
          <Analytics />
        </MainLayout>
      </ProtectedRoute>
    }
  />

  {/* HISTORY */}

  <Route
    path="/history"
    element={
      <ProtectedRoute>
        <MainLayout>
          <History />
        </MainLayout>
      </ProtectedRoute>
    }
  />

  {/* RESUME ANALYZER */}

  <Route
    path="/resume"
    element={
      <ProtectedRoute>
        <MainLayout>
          <Resume />
        </MainLayout>
      </ProtectedRoute>
    }
  />

  {/* ROADMAP */}

  <Route
    path="/roadmap"
    element={
      <ProtectedRoute>
        <MainLayout>
          <Roadmap />
        </MainLayout>
      </ProtectedRoute>
    }
  />

  {/* LOGIN */}

  <Route
    path="/login"
    element={<Login />}
  />

  {/* SIGNUP */}

  <Route
    path="/signup"
    element={<Signup />}
  />

</Routes>
  )
}

export default App