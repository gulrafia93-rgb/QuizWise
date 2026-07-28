import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { extractTextFromPdf } from '../services/pdfService'

const SUGGESTIONS = [
  'Biology',
  'World History',
  'JavaScript Basics',
  'Chemistry',
  'Math',
]

const MAX_TOPIC_LENGTH = 60
const MAX_NOTES_LENGTH = 6000

const DIFFICULTIES = [
  'Easy',
  'Medium',
  'Hard',
]

function sanitizeTopic(raw) {
  return raw
    .replace(/[\n\r`{}[\]<>]/g, '')
    .trim()
    .slice(0, MAX_TOPIC_LENGTH)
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
      const text = await extractTextFromPdf(file)

      if (!text) {
        setFileError(
          "Couldn't find readable text in that PDF. Try pasting text instead."
        )
      } else {
        setNotes(text)
      }
    } catch (err) {
      setFileError('Could not read that PDF. Try pasting the text instead.')
      console.error(err)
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

      navigate('/quiz', {
        state: {
          topic: clean,
          startDifficulty: difficulty,
        },
      })
    } else {
      const clean = notes.trim().slice(0, MAX_NOTES_LENGTH)

      if (!clean) return

      navigate('/quiz', {
        state: {
          content: clean,
          startDifficulty: difficulty,
        },
      })
    }
  }

  const canStart =
    mode === 'topic'
      ? !!sanitizeTopic(topic)
      : !!notes.trim()

  return (
  <div className="max-w-lg mx-auto p-6 sm:p-8 rounded-2xl bg-[#FCFAF7] dark:bg-[#2D221B] border border-[#E9DDCC] shadow-lg">

      <h1 className="text-3xl font-bold mb-2 text-[#5C3B23] dark:text-[#F7F1E8]">
        What do you want to study?
      </h1>

     <p className="text-[#7A5230] dark:text-[#E9DDCC] mb-6 text-sm">
        Pick a topic, or paste/upload your own notes — we'll generate a quiz
        that adapts to you as you go.
      </p>

      {/* Mode Switch */}

      <div className="flex gap-2 mb-6 bg-[#F7F1E8] dark:bg-[#46352A] rounded-xl p-1 w-fit">

        <button
          type="button"
          onClick={() => setMode('topic')}
          className={`px-4 py-2 rounded-lg text-sm font-semibold transition ${
           mode === 'topic'
? 'bg-[#FCFAF7] text-[#5C3B23] shadow'
: 'text-[#7A5230] hover:bg-[#E9DDCC]'
          }`}
        >
          By Topic
        </button>

        <button
          type="button"
          onClick={() => setMode('notes')}
          className={`px-4 py-2 rounded-lg text-sm font-semibold transition ${
           mode === 'topic'
? 'bg-[#FCFAF7] text-[#5C3B23] shadow'
: 'text-[#7A5230] hover:bg-[#E9DDCC]'
          }`}
        >
          From Your Notes
        </button>

      </div>

      <form onSubmit={handleStart} className="space-y-5">

        {mode === 'topic' ? (

          <>
            <div>

              <input
                type="text"
                value={topic}
                onChange={(e) =>
                  setTopic(
                    e.target.value.slice(
                      0,
                      MAX_TOPIC_LENGTH
                    )
                  )
                }
                maxLength={MAX_TOPIC_LENGTH}
                placeholder="Type any topic..."
               className="
w-full
rounded-xl
border
border-[#D8C8B5]
bg-white
px-4
py-3
text-lg
focus:outline-none
focus:ring-2
focus:ring-[#C9B49A]
focus:border-[#7A5230]
"
              />

              {topic.length > 0 && (
                <p className="text-xs text-gray-500 mt-1 text-right">
                  {MAX_TOPIC_LENGTH - topic.length} characters left
                </p>
              )}

            </div>

            <div>

              <p className="text-sm text-[#5C3B23] mb-2">
                Or pick a suggestion:
              </p>

              <div className="flex flex-wrap gap-2">

                {SUGGESTIONS.map((chip) => (

                  <button
                    key={chip}
                    type="button"
                    onClick={() => handleChipClick(chip)}
                    className={`
                      px-4
                      py-2
                      rounded-full
                      text-sm
                      font-medium
                      transition
                      ${
                        topic === chip
                          ? 'bg-[#7A5230] text-white'
                          : 'bg-[#F7F1E8] border border-[#D8C8B5] text-[#5C3B23] hover:bg-[#E9DDCC]'
                      }
                    `}
                  >
                    {chip}
                  </button>

                ))}

              </div>

            </div>

          </>
                  ) : (

          <div>

            <label className="block text-sm text-[#5C3B23] dark:text-[#E9DDCC] mb-2">
              Paste your notes, or upload a PDF
            </label>

            <textarea
              value={notes}
              onChange={(e) =>
                setNotes(e.target.value.slice(0, MAX_NOTES_LENGTH))
              }
              rows={8}
              placeholder="Paste your study notes here..."
             className="
w-full
rounded-xl
border
border-[#D8C8B5]
bg-white
px-4
py-3
focus:outline-none
focus:ring-2
focus:ring-[#C9B49A]
focus:border-[#7A5230]
"
            />

            <p className="text-xs text-gray-500 mt-1 text-right">
              {notes.length}/{MAX_NOTES_LENGTH} characters
            </p>

            <div className="mt-3">

              <label
                className="
                  inline-flex
                  items-center
                  gap-2
                  px-4
                  py-2
                  rounded-lg
                  bg-blue-100
                  text-blue-700
                  font-medium
                  cursor-pointer
                  hover:bg-blue-200
                  transition
                "
              >
                <input
                  type="file"
                  accept="application/pdf"
                  onChange={handleFileChange}
                  className="hidden"
                />

                {extracting
                  ? 'Reading PDF...'
                  : 'Upload a PDF instead'}
              </label>

              {fileError && (
                <p className="text-xs text-red-500 mt-2">
                  {fileError}
                </p>
              )}

            </div>

          </div>

        )}

        {/* Difficulty */}

        <div>

          <p className="text-sm text-[#5C3B23] dark:text-[#E9DDCC] mb-2">
            Starting difficulty:
          </p>

          <div className="flex gap-2">

            {DIFFICULTIES.map((level) => (

              <button
                key={level}
                type="button"
                onClick={() => setDifficulty(level)}
                className={`
                  flex-1
                  px-4
                  py-2
                  rounded-lg
                  text-sm
                  font-medium
                  transition
                  ${
                    difficulty === level
                      ? 'bg-[#7A5230] text-white'
                      : 'bg-[#FCFAF7] border border-[#D8C8B5] text-[#5C3B23] hover:bg-[#E9DDCC]'
                  }
                `}
              >
                {level}
              </button>

            ))}

          </div>

          <p className="text-xs text-gray-500 mt-2">
            The quiz still adapts up or down from here based on your answers.
          </p>

        </div>

        {/* Start Button */}

        <button
          type="submit"
          disabled={!canStart || extracting}
         className="
inline-flex
items-center
gap-2
px-4
py-2
rounded-lg
bg-[#F7F1E8]
text-[#5C3B23]
font-medium
cursor-pointer
hover:bg-[#E9DDCC]
transition
"
        >
          Start Quiz
        </button>

      </form>

    </div>
  )
}