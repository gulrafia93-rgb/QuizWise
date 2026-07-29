import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

const SUGGESTIONS = ['Biology', 'World History', 'JavaScript Basics', 'Chemistry', 'Math']
const MAX_TOPIC_LENGTH = 60
const MAX_NOTES_LENGTH = 6000
const DIFFICULTIES = ['Easy', 'Medium', 'Hard']

function sanitizeTopic(raw) {
  return raw.replace(/[\n\r`{}[\]<>]/g, '').trim().slice(0, MAX_TOPIC_LENGTH)
}

export default function Topics() {
  const [mode, setMode] = useState('topic')
  const [topic, setTopic] = useState('')
  const [notes, setNotes] = useState('')
  const [difficulty, setDifficulty] = useState('Medium')
  const [extracting, setExtracting] = useState(false)
  const [fileError, setFileError] = useState('')
  const navigate = useNavigate()

  function handleChipClick(chip) {
    setTopic(chip)
  }

  async function handleFileChange(e) {
    const file = e.target.files?.[0]
    if (!file) return
    setFileError('')
    if (file.type !== 'application/pdf') {
      setFileError('Please upload a PDF file.')
      return
    }
    setExtracting(true)
    try {
      const { extractTextFromPdf } = await import('../services/pdfService')
      const text = await extractTextFromPdf(file)
      if (!text) {
        setFileError("Couldn't find readable text in that PDF. Try pasting text instead.")
      } else {
        setNotes(text)
      }
    } catch (err) {
      setFileError('Could not read that PDF. Try pasting the text instead.')
    } finally {
      setExtracting(false)
      e.target.value = ''
    }
  }

  function handleStart(e) {
    e.preventDefault()
    if (mode === 'topic') {
      const clean = sanitizeTopic(topic)
      if (!clean) return
      navigate('/quiz', { state: { topic: clean, startDifficulty: difficulty } })
    } else {
      const clean = notes.trim().slice(0, MAX_NOTES_LENGTH)
      if (!clean) return
      navigate('/quiz', { state: { content: clean, startDifficulty: difficulty } })
    }
  }

  const canStart = mode === 'topic' ? !!sanitizeTopic(topic) : !!notes.trim()

  return (
    <div className="max-w-lg mx-auto mt-10 mb-10 p-6 sm:p-8 border
      border-[#E9DDCC]
      dark:border-[#5A4333] rounded-md shadow-md">
      <h1 className="text-2xl sm:text-3xl font-bold mb-1 text-gray-900 dark:text-gray-100">What do you want to study?</h1>
      <p className="text-gray-500 dark:text-gray-400 mb-6 text-sm">
        Pick a topic, or paste/upload your own notes — we'll generate a quiz that adapts to you as you go.
      </p>

      <div className="flex gap-2 mb-6 bg-gray-100 dark:bg-gray-800 rounded-lg p-1 w-fit">
        <button
          type="button"
          onClick={() => setMode('topic')}
          className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
            mode === 'topic'
              ? 'bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 shadow-sm'
              : 'text-gray-500 dark:text-gray-400'
          }`}
        >
          By Topic
        </button>
        <button
          type="button"
          onClick={() => setMode('notes')}
          className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
            mode === 'notes'
              ? 'bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 shadow-sm'
              : 'text-gray-500 dark:text-gray-400'
          }`}
        >
          From Your Notes
        </button>
      </div>

      <form onSubmit={handleStart} className="space-y-5">
        {mode === 'topic' ? (
          <>
            <div>
              <label htmlFor="topic-input" className="sr-only">Topic</label>
              <input
                id="topic-input"
                type="text"
                value={topic}
                onChange={(e) => setTopic(e.target.value.slice(0, MAX_TOPIC_LENGTH))}
                maxLength={MAX_TOPIC_LENGTH}
                placeholder="Type any topic..."
                className="w-full border border-[#E9DDCC] dark:border-[#5A4333] dark:bg-gray-800 dark:text-gray-100 rounded-lg px-4 py-3 text-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              />
              {topic.length > 0 && (
                <p className="text-xs text-gray-400 mt-1 text-right">{MAX_TOPIC_LENGTH - topic.length} characters left</p>
              )}
            </div>
            <div>
              <p className="text-sm text-gray-500 dark:text-gray-400 mb-2">Or pick a suggestion:</p>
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
                        : 'bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700'
                    }`}
                  >
                    {chip}
                  </button>
                ))}
              </div>
            </div>
          </>
        ) : (
          <div>
            <label htmlFor="notes-input" className="block text-sm text-gray-500 dark:text-gray-400 mb-2">
              Paste your notes, or upload a PDF
            </label>
            <textarea
              id="notes-input"
              value={notes}
              onChange={(e) => setNotes(e.target.value.slice(0, MAX_NOTES_LENGTH))}
              rows={8}
              placeholder="Paste your study notes here..."
              className="w-full border border-[#E9DDCC] dark:border-[#5A4333]  dark:bg-gray-800 dark:text-gray-100 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            />
            <p className="text-xs text-gray-400 mt-1 text-right">{notes.length}/{MAX_NOTES_LENGTH} characters</p>

            <div className="mt-3">
              <label className="inline-flex items-center gap-2 px-4 py-2 bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 rounded-lg text-sm font-medium cursor-pointer hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors">
                <input type="file" accept="application/pdf" onChange={handleFileChange} className="hidden" />
                {extracting ? 'Reading PDF...' : 'Upload a PDF instead'}
              </label>
              {fileError && <p className="text-xs text-red-500 mt-2">{fileError}</p>}
            </div>
          </div>
        )}

        <div>
          <p className="text-sm text-gray-500 dark:text-gray-400 mb-2">Starting difficulty:</p>
          <div className="flex gap-2">
            {DIFFICULTIES.map((level) => (
              <button
                type="button"
                key={level}
                onClick={() => setDifficulty(level)}
                aria-pressed={difficulty === level}
                className={`flex-1 px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                  difficulty === level
                    ? 'bg-blue-600 text-white'
                    : 'bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700'
                }`}
              >
                {level}
              </button>
            ))}
          </div>
          <p className="text-xs text-gray-400 mt-1">The quiz still adapts up or down from here based on your answers.</p>
        </div>

        <button
          type="submit"
          disabled={!canStart || extracting}
          className="w-full bg-blue-600 text-white rounded-lg py-3 font-medium hover:bg-blue-700 active:scale-[0.99] disabled:opacity-40 disabled:cursor-not-allowed disabled:active:scale-100 transition-all"
        >
          Start Quiz
        </button>
      </form>
    </div>
  )
}