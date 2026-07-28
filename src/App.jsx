import { Routes, Route } from 'react-router-dom'
import Login from './pages/Login'
import Signup from './pages/Signup'
import Topics from './pages/Topics'
import Quiz from './pages/Quiz'
import QuizSummary from './pages/QuizSummary'
import Dashboard from './pages/Dashboard'
import NotFound from './pages/NotFound'
import Header from './components/Header'
import Footer from './components/Footer'
import ProtectedRoute from './components/ProtectedRoute'
import PublicRoute from './components/PublicRoute'

function AuthenticatedLayout({ children }) {
  return (
    <ProtectedRoute>
      <div className="min-h-screen flex flex-col">
        <Header />
        <div className="flex-1">{children}</div>
        <Footer />
      </div>
    </ProtectedRoute>
  )
}

function PublicLayout({ children }) {
  return (
    <div className="min-h-screen flex flex-col">
      <div className="flex-1">{children}</div>
      <Footer />
    </div>
  )
}

export default function App() {
  return (
    <Routes>
      <Route path="/login" element={<PublicRoute><PublicLayout><Login /></PublicLayout></PublicRoute>} />
      <Route path="/signup" element={<PublicRoute><PublicLayout><Signup /></PublicLayout></PublicRoute>} />
      <Route path="/" element={<AuthenticatedLayout><Topics /></AuthenticatedLayout>} />
      <Route path="/quiz" element={<AuthenticatedLayout><Quiz /></AuthenticatedLayout>} />
      <Route path="/quiz-summary" element={<AuthenticatedLayout><QuizSummary /></AuthenticatedLayout>} />
      <Route path="/dashboard" element={<AuthenticatedLayout><Dashboard /></AuthenticatedLayout>} />
      <Route path="*" element={<PublicLayout><NotFound /></PublicLayout>} />
    </Routes>
  )
}