const COLORS = {
  Easy: 'bg-green-100 text-green-700',
  Medium: 'bg-yellow-100 text-yellow-700',
  Hard: 'bg-red-100 text-red-700',
}

export default function DifficultyBadge({ difficulty }) {
  const colorClass = COLORS[difficulty] || 'bg-gray-100 text-gray-700'
  return (
    <span className={`px-3 py-1 rounded-full text-xs font-semibold ${colorClass}`}>
      {difficulty}
    </span>
  )
}