export default function QuestionCard({
  question,
  options,
  correctAnswer,
  selectedAnswer,
  isAnswered,
  onSelectAnswer,
}) {

  function getButtonClass(option) {

    if (!isAnswered) {
      return `
        border border-[#D8C8B5]
        bg-[#FCFAF7]
        dark:bg-[#F7F1E8]
        hover:bg-[#F7F1E8]
        hover:border-[#7A5230]
        hover:shadow-md
      `
    }

    if (option === correctAnswer) {
      return `
        border-emerald-500
        bg-emerald-50
        dark:bg-emerald-950
        text-emerald-700
        dark:text-emerald-300
      `
    }

    if (option === selectedAnswer && option !== correctAnswer) {
      return `
        border-red-500
        bg-red-50
        dark:bg-red-950
        text-red-700
        dark:text-red-300
      `
    }

    return `
      border border-[#D8C8B5]
      bg-[#FCFAF7]
      dark:bg-[#3B2E26]
      text-[#7A5230]
      dark:text-[#F7F1E8]
      opacity-60
    `
  }

  function getIcon(option) {

    if (!isAnswered) return null

    if (option === correctAnswer) {
      return <span className="mr-2">✓</span>
    }

    if (option === selectedAnswer && option !== correctAnswer) {
      return <span className="mr-2">✕</span>
    }

    return null
  }

  return (
    <div className="space-y-4">

      <h2
        className="
          text-xl
          font-bold
          leading-8
          text-[#5C3B23]
          dark:text-[#F7F1E8]
        "
      >
        {question}
      </h2>

      <div
        className="space-y-3"
        role="group"
        aria-label="Answer options"
      >

        {options.map((option, index) => (

          <button
            key={`${index}-${option}`}
            onClick={() => onSelectAnswer(option)}
            disabled={isAnswered}
            aria-pressed={selectedAnswer === option}
            className={`
              w-full
              text-left
              rounded-xl
              px-4
              py-3
              flex
              items-center
              transition-all
              duration-300
              font-medium
              disabled:cursor-not-allowed

              !text-[#5C3B23]
              dark:!text-[#5C3B23]

              ${getButtonClass(option)}
            `}
          >

            {getIcon(option)}

            <span className="flex-1">
              {option}
            </span>

          </button>

        ))}

      </div>

    </div>
  )
}