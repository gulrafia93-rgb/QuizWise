const MAX_HISTORY = 30

function keyFor(identifier) {
  return `quizwise_seen_${identifier.toLowerCase().trim()}`
}

export function getSeenQuestions(identifier) {
  try {
    const raw = localStorage.getItem(keyFor(identifier))
    return raw ? JSON.parse(raw) : []
  } catch {
    return []
  }
}

export function addSeenQuestion(identifier, questionText) {
  try {
    const key = keyFor(identifier)
    const existing = getSeenQuestions(identifier)
    const updated = [questionText, ...existing].slice(0, MAX_HISTORY)
    localStorage.setItem(key, JSON.stringify(updated))
  } catch {
    // localStorage unavailable — fail silently, non-critical
  }
}