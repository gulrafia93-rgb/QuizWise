import { useEffect, useRef, useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { saveQuizAttempt } from '../services/quizAttemptsService'
import DifficultyBadge from '../components/DifficultyBadge'

export default function QuizSummary() {
  const location = useLocation()
  const navigate = useNavigate()
  const { user } = useAuth()
  const { topic, score, totalQuestions, difficultyReached } = location.state || {}
  const hasSaved = useRef(false)

  const [saveStatus, setSaveStatus] = useState('saving')

  useEffect(() => {
    if (!topic) {
      navigate('/')
      return
    }
    if (hasSaved.current) return
    hasSaved.current = true
    saveAttempt()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [topic])

  async function saveAttempt() {
    try {
      await saveQuizAttempt({
        userId: user.id,
        topic,
        score,
        totalQuestions,
        difficultyReached,
      })
      setSaveStatus('saved')
    } catch (err) {
      setSaveStatus('error')
    }
  }

  if (!topic) return null

  const percentage = Math.round((score / totalQuestions) * 100)
  const encouragement =
    percentage >= 80 ? "Excellent work!" : percentage >= 50 ? "Nice progress!" : "Keep practicing!"

  return (
    <div className="max-w-lg mx-auto p-6 sm:p-8 text-center">
      <h1 className="text-2xl sm:text-3xl font-bold mb-1 text-gray-900">Quiz Complete!</h1>
      <p className="text-gray-500 mb-6">Topic: {topic}</p>

      <div className="bg-gray-50 rounded-xl p-8 mb-6 space-y-3 border border-gray-100">
        <p className="text-4xl font-bold text-blue-600">
          {score} / {totalQuestions}
        </p>
        <p className="text-sm text-gray-500">{encouragement}</p>
        <div className="flex items-center justify-center gap-2 pt-2">
          <span className="text-sm text-gray-500">Highest difficulty reached:</span>
          <DifficultyBadge difficulty={difficultyReached} />
        </div>
      </div>

      {saveStatus === 'error' && (
        <p className="text-xs text-red-500 mb-4">
          Couldn't save this result to your history, but your score above is accurate.
        </p>
      )}

      <div className="flex flex-col sm:flex-row gap-3 justify-center">
        <button
          onClick={() => navigate('/')}
          className="bg-blue-600 text-white rounded-lg px-6 py-3 font-medium hover:bg-blue-700 active:scale-[0.99] transition-all"
        >
          Take Another Quiz
        </button>
        <button
          onClick={() => navigate('/dashboard')}
          className="bg-gray-100 text-gray-700 rounded-lg px-6 py-3 font-medium hover:bg-gray-200 active:scale-[0.99] transition-all"
        >
          View Dashboard
        </button>
      </div>
    </div>
  )
}