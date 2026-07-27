export default function QuestionCard({ question, options, correctAnswer, selectedAnswer, isAnswered, onSelectAnswer }) {
  function getButtonClass(option) {
    if (!isAnswered) {
      return 'border hover:bg-gray-50'
    }
    if (option === correctAnswer) {
      return 'border-green-500 bg-green-50 text-green-700'
    }
    if (option === selectedAnswer && option !== correctAnswer) {
      return 'border-red-500 bg-red-50 text-red-700'
    }
    return 'border opacity-60'
  }

  return (
    <div className="space-y-4">
      <h2 className="text-xl font-semibold">{question}</h2>
      <div className="space-y-2">
        {options.map((option) => (
          <button
            key={option}
            onClick={() => onSelectAnswer(option)}
            disabled={isAnswered}
            className={`w-full text-left rounded px-4 py-3 transition-colors disabled:cursor-not-allowed ${getButtonClass(option)}`}
          >
            {option}
          </button>
        ))}
      </div>
    </div>
  )
}