const GEMINI_API_KEY = import.meta.env.VITE_GEMINI_API_KEY
const GEMINI_URL = `https://generativelanguage.googleapis.com/v1beta/models/gemini-3.1-flash-lite:generateContent?key=${GEMINI_API_KEY}`

const RESPONSE_SCHEMA = {
  type: 'object',
  properties: {
    question: { type: 'string' },
    options: {
      type: 'array',
      items: { type: 'string' },
      minItems: 4,
      maxItems: 4,
    },
    correctAnswer: { type: 'string' },
    difficulty: { type: 'string', enum: ['Easy', 'Medium', 'Hard'] },
  },
  required: ['question', 'options', 'correctAnswer', 'difficulty'],
}

function buildPrompt(topic, difficulty) {
  return `You are a quiz question generator for a study app called QuizWise.

Generate ONE multiple-choice question about the topic: "${topic}".
The difficulty level must be: ${difficulty}.

Rules:
- Exactly 4 answer options.
- Exactly one option must be correct, and it must match one of the 4 options exactly (character for character).
- Questions should be clear, factually accurate, and appropriate for a student studying this topic.
- Do not include the difficulty level in the question text itself.
- The "difficulty" field in your response must be exactly "${difficulty}".`
}

function wait(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms))
}

async function callGemini(topic, difficulty) {
  const response = await fetch(GEMINI_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      contents: [{ parts: [{ text: buildPrompt(topic, difficulty) }] }],
      generationConfig: {
        responseMimeType: 'application/json',
        responseSchema: RESPONSE_SCHEMA,
        temperature: 0.9,
      },
    }),
  })

  if (response.status === 429) {
    throw new Error('RATE_LIMITED')
  }

  if (!response.ok) {
    const errBody = await response.text()
    throw new Error(`Gemini API error (${response.status}): ${errBody}`)
  }

  const data = await response.json()
  const text = data.candidates?.[0]?.content?.parts?.[0]?.text
  if (!text) throw new Error('Gemini API returned no content')

  const parsed = JSON.parse(text)

  if (
    !parsed.question ||
    !Array.isArray(parsed.options) ||
    parsed.options.length !== 4 ||
    !parsed.correctAnswer ||
    !parsed.options.includes(parsed.correctAnswer)
  ) {
    throw new Error('Gemini API returned malformed question data')
  }

  return parsed
}

export async function generateQuestion(topic, difficulty) {
  try {
    return await callGemini(topic, difficulty)
  } catch (firstError) {
    await wait(firstError.message === 'RATE_LIMITED' ? 5000 : 1000)
    try {
      return await callGemini(topic, difficulty)
    } catch (secondError) {
      if (secondError.message === 'RATE_LIMITED') {
        throw new Error('Gemini is rate-limiting requests right now. Please wait a moment and try again.')
      }
      throw new Error('Could not generate a question right now. Please try again.')
    }
  }
}