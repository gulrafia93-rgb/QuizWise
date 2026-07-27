import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { getQuizAttempts } from '../services/quizAttemptsService'
import DifficultyBadge from '../components/DifficultyBadge'
import ProgressChart from '../components/ProgressChart'

export default function Dashboard() {
  const { user } = useAuth()
  const navigate = useNavigate()
  const [attempts, setAttempts] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    loadAttempts()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  async function loadAttempts() {
    setLoading(true)
    setError('')
    try {
      const data = await getQuizAttempts(user.id)
      setAttempts(data)
    } catch (err) {
      setError('Could not load your quiz history right now.')
    } finally {
      setLoading(false)
    }
  }

  if (loading) {
    return (
      <div className="max-w-2xl mx-auto p-6 sm:p-8">
        <div className="animate-pulse space-y-4">
          <div className="h-8 bg-gray-100 rounded w-48"></div>
          <div className="h-64 bg-gray-100 rounded-lg"></div>
          <div className="h-16 bg-gray-100 rounded-lg"></div>
          <div className="h-16 bg-gray-100 rounded-lg"></div>
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="max-w-2xl mx-auto p-8 text-center">
        <p className="text-red-600 mb-4">{error}</p>
        <button
          onClick={loadAttempts}
          className="bg-blue-600 text-white rounded-lg px-6 py-3 font-medium hover:bg-blue-700 transition-colors"
        >
          Try Again
        </button>
      </div>
    )
  }

  if (attempts.length === 0) {
    return (
      <div className="max-w-2xl mx-auto p-6 sm:p-8 text-center">
        <h1 className="text-2xl sm:text-3xl font-bold mb-2 text-gray-900">Your Progress</h1>
        <p className="text-gray-500 mb-6">You haven't completed any quizzes yet — your first result will show up here.</p>
        <button
          onClick={() => navigate('/')}
          className="bg-blue-600 text-white rounded-lg px-6 py-3 font-medium hover:bg-blue-700 active:scale-[0.99] transition-all"
        >
          Start Your First Quiz
        </button>
      </div>
    )
  }

  return (
    <div className="max-w-2xl mx-auto p-6 sm:p-8">
      <h1 className="text-2xl sm:text-3xl font-bold mb-6 text-gray-900">Your Progress</h1>

      <div className="bg-gray-50 rounded-xl p-4 mb-8 border border-gray-100">
        <ProgressChart attempts={attempts} />
      </div>

      <h2 className="text-lg font-semibold mb-3 text-gray-900">Recent Attempts</h2>
      <div className="space-y-2">
        {attempts.map((attempt) => (
          <div
            key={attempt.id}
            className="flex items-center justify-between border border-gray-200 rounded-lg px-4 py-3 hover:border-gray-300 transition-colors"
          >
            <div>
              <p className="font-medium text-gray-900">{attempt.topic}</p>
              <p className="text-xs text-gray-400">
                {new Date(attempt.completed_at).toLocaleDateString()}
              </p>
            </div>
            <div className="flex items-center gap-3">
              <DifficultyBadge difficulty={attempt.difficulty_reached} />
              <span className="font-semibold text-blue-600 min-w-[3rem] text-right">
                {attempt.score}/{attempt.total_questions}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}