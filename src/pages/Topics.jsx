import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

const SUGGESTIONS = ['Biology', 'World History', 'JavaScript Basics', 'Chemistry', 'Math']

export default function Topics() {
  const [topic, setTopic] = useState('')
  const navigate = useNavigate()

  function handleStart(e) {
    e.preventDefault()
    const trimmed = topic.trim()
    if (!trimmed) return
    navigate('/quiz', { state: { topic: trimmed } })
  }

  function handleChipClick(chip) {
    setTopic(chip)
  }

  return (
    <div className="max-w-lg mx-auto p-6 sm:p-8">
      <h1 className="text-2xl sm:text-3xl font-bold mb-1 text-gray-900">What do you want to study?</h1>
      <p className="text-gray-500 mb-6 text-sm">Pick a topic and we'll generate a quiz that adapts to you as you go.</p>

      <form onSubmit={handleStart} className="space-y-5">
        <div>
          <label htmlFor="topic-input" className="sr-only">
            Topic
          </label>
          <input
            id="topic-input"
            type="text"
            value={topic}
            onChange={(e) => setTopic(e.target.value)}
            placeholder="Type any topic..."
            className="w-full border border-gray-300 rounded-lg px-4 py-3 text-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
          />
        </div>

        <div>
          <p className="text-sm text-gray-500 mb-2">Or pick a suggestion:</p>
          <div className="flex flex-wrap gap-2">
            {SUGGESTIONS.map((chip) => (
              <button
                type="button"
                key={chip}
                onClick={() => handleChipClick(chip)}
                aria-pressed={topic === chip}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                  topic === chip
                    ? 'bg-blue-600 text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {chip}
              </button>
            ))}
          </div>
        </div>

        <button
          type="submit"
          disabled={!topic.trim()}
          className="w-full bg-blue-600 text-white rounded-lg py-3 font-medium hover:bg-blue-700 active:scale-[0.99] disabled:opacity-40 disabled:cursor-not-allowed disabled:active:scale-100 transition-all"
        >
          Start Quiz
        </button>
      </form>
    </div>
  )
}