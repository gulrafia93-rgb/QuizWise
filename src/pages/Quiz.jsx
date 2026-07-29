import { useEffect, useRef, useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { generateQuestion } from '../services/aiService'
import { getSeenQuestions, addSeenQuestion } from '../services/questionHistoryService'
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

function higherOf(a, b) {
  return DIFFICULTY_ORDER.indexOf(a) > DIFFICULTY_ORDER.indexOf(b) ? a : b
}

function historyKeyFor(topic, content) {
  if (topic) return topic.toLowerCase().trim()
  return 'notes-' + content.slice(0, 40).toLowerCase().trim()
}

function displayLabelFor(topic, content) {
  if (topic) return topic
  const firstWords = content.trim().split(/\s+/).slice(0, 6).join(' ')
  return `My Notes: ${firstWords}${content.length > firstWords.length ? '...' : ''}`
}

export default function Quiz() {
  const location = useLocation()
  const navigate = useNavigate()
  const topic = location.state?.topic
  const content = location.state?.content
  const startDifficulty = location.state?.startDifficulty || 'Medium'
  const hasFetched = useRef(false)
  const highestDifficultyRef = useRef(startDifficulty)
  const sessionSeenRef = useRef([])
  const historyKeyRef = useRef(historyKeyFor(topic, content))

  const [question, setQuestion] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  const [difficulty, setDifficulty] = useState(startDifficulty)
  const [score, setScore] = useState(0)
  const [questionNumber, setQuestionNumber] = useState(1)
  const [selectedAnswer, setSelectedAnswer] = useState(null)
  const [isAnswered, setIsAnswered] = useState(false)

  useEffect(() => {
    if (!topic && !content) {
      navigate('/')
      return
    }
    if (hasFetched.current) return
    hasFetched.current = true
    loadQuestion(startDifficulty)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [topic, content])

  async function loadQuestion(atDifficulty) {
    setLoading(true)
    setError('')
    setSelectedAnswer(null)
    setIsAnswered(false)
    try {
      const persistedSeen = getSeenQuestions(historyKeyRef.current)
      const excludeQuestions = [...sessionSeenRef.current, ...persistedSeen].slice(0, 25)
      const q = await generateQuestion({ topic, content, difficulty: atDifficulty, excludeQuestions })
      sessionSeenRef.current = [q.question, ...sessionSeenRef.current]
      addSeenQuestion(historyKeyRef.current, q.question)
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
    const finalScore = isCorrect ? score + 1 : score

    highestDifficultyRef.current = higherOf(highestDifficultyRef.current, nextDifficulty)

    if (isCorrect) {
      setScore(finalScore)
    }

    setTimeout(() => {
      const nextQuestionNumber = questionNumber + 1
      if (nextQuestionNumber > TOTAL_QUESTIONS) {
        navigate('/quiz-summary', {
          state: {
            topic: displayLabelFor(topic, content),
            score: finalScore,
            totalQuestions: TOTAL_QUESTIONS,
            difficultyReached: highestDifficultyRef.current,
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
    loadQuestion(difficulty)
  }

  if (loading) {
    return (
     <div className="max-w-lg mx-auto p-8 text-center text-[#7A5230] dark:text-[#E9DDCC]">
        Generating your question...
      </div>
    )
  }

  if (error) {
    return (
      <div className="max-w-lg mx-auto p-8 text-center">
        <p className="
bg-gradient-to-r
from-[#7A5230]
to-[#9A6A42]
text-white
rounded-lg
px-5
py-2.5
font-medium
hover:from-[#694528]
hover:to-[#7A5230]
transition-all
shadow-md
">{error}</p>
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
   <div className="max-w-lg mx-auto mt-20 mb-20 p-8 rounded-2xl bg-[#FCFAF7] dark:bg-[#2D221B] border border-[#E9DDCC] dark:border-[#5A4333] shadow-xl">
      <div className="flex items-center justify-between mb-4">
       <p className="text-sm font-medium text-[#7A5230] dark:text-[#E9DDCC]">
          Question {questionNumber}/{TOTAL_QUESTIONS} &middot; Score: {score}
        </p>
        <DifficultyBadge difficulty={difficulty} />
      </div>
     <p className="text-xs text-[#A67C52] dark:text-[#D8C8B5] mb-4 truncate">{displayLabelFor(topic, content)}</p>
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