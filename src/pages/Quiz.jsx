import { useEffect, useRef, useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { generateQuestion } from '../services/aiService'
import QuestionCard from '../components/QuestionCard'
import DifficultyBadge from '../components/DifficultyBadge'

const TOTAL_QUESTIONS = 10
const DIFFICULTY_ORDER = ['Easy', 'Medium', 'Hard']

function moveUp(difficulty) {
  const index = DIFFICULTY_ORDER.indexOf(difficulty)
  return DIFFICULTY_ORDER[Math.min(index + 1, DIFFICULTY_ORDER.length - 1)]
}

function moveDown(difficulty) {
  const index = DIFFICULTY_ORDER.indexOf(difficulty)
  return DIFFICULTY_ORDER[Math.max(index - 1, 0)]
}

export default function Quiz() {
  const location = useLocation()
  const navigate = useNavigate()
  const topic = location.state?.topic
  const hasFetched = useRef(false)

  const [question, setQuestion] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  const [difficulty, setDifficulty] = useState('Medium')
  const [highestDifficulty, setHighestDifficulty] = useState('Medium')
  const [score, setScore] = useState(0)
  const [questionNumber, setQuestionNumber] = useState(1)
  const [selectedAnswer, setSelectedAnswer] = useState(null)
  const [isAnswered, setIsAnswered] = useState(false)

  useEffect(() => {
    if (!topic) {
      navigate('/')
      return
    }
    if (hasFetched.current) return
    hasFetched.current = true
    loadQuestion('Medium')
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [topic])

  async function loadQuestion(atDifficulty) {
    setLoading(true)
    setError('')
    setSelectedAnswer(null)
    setIsAnswered(false)
    try {
      const q = await generateQuestion(topic, atDifficulty)
      setQuestion(q)
    } catch (err) {
      setError(err.message || 'Something went wrong generating your question.')
    } finally {
      setLoading(false)
    }
  }

  function handleSelectAnswer(selected) {
    if (isAnswered) return
    setSelectedAnswer(selected)
    setIsAnswered(true)

    const isCorrect = selected === question.correctAnswer
    const nextDifficulty = isCorrect ? moveUp(difficulty) : moveDown(difficulty)

    if (isCorrect) {
      setScore((s) => s + 1)
    }

    if (DIFFICULTY_ORDER.indexOf(nextDifficulty) > DIFFICULTY_ORDER.indexOf(highestDifficulty)) {
      setHighestDifficulty(nextDifficulty)
    }

    setTimeout(() => {
      const nextQuestionNumber = questionNumber + 1
      if (nextQuestionNumber > TOTAL_QUESTIONS) {
        navigate('/quiz-summary', {
          state: {
            topic,
            score: isCorrect ? score + 1 : score,
            totalQuestions: TOTAL_QUESTIONS,
            difficultyReached: DIFFICULTY_ORDER.indexOf(nextDifficulty) > DIFFICULTY_ORDER.indexOf(highestDifficulty)
              ? nextDifficulty
              : highestDifficulty,
          },
        })
        return
      }
      setDifficulty(nextDifficulty)
      setQuestionNumber(nextQuestionNumber)
      loadQuestion(nextDifficulty)
    }, 1200)
  }

  function handleRetry() {
    hasFetched.current = true
    loadQuestion(difficulty)
  }

  if (loading) {
    return (
      <div className="max-w-lg mx-auto p-8 text-center text-gray-600">
        Generating your question...
      </div>
    )
  }

  if (error) {
    return (
      <div className="max-w-lg mx-auto p-8 text-center">
        <p className="text-red-600 mb-4">{error}</p>
        <button
          onClick={handleRetry}
          className="bg-blue-600 text-white rounded px-4 py-2 hover:bg-blue-700"
        >
          Try Again
        </button>
      </div>
    )
  }

  return (
    <div className="max-w-lg mx-auto p-8">
      <div className="flex items-center justify-between mb-4">
        <p className="text-sm text-gray-500">
          Question {questionNumber}/{TOTAL_QUESTIONS} &middot; Score: {score}
        </p>
        <DifficultyBadge difficulty={difficulty} />
      </div>
      <p className="text-xs text-gray-400 mb-4">Topic: {topic}</p>
      <QuestionCard
        question={question.question}
        options={question.options}
        correctAnswer={question.correctAnswer}
        selectedAnswer={selectedAnswer}
        isAnswered={isAnswered}
        onSelectAnswer={handleSelectAnswer}
      />
    </div>
  )
}