export default function Footer() {
  return (
    <footer
      className="
        mt-auto
        py-5
        text-center
        text-sm
        bg-[#FCFAF7]
        dark:bg-[#2D221B]
        border-t
        border-[#E9DDCC]
        dark:border-[#5A4333]
        text-[#7A5230]
        dark:text-[#D8C8B5]
      "
    >
      <p>
        © {new Date().getFullYear()}{" "}
        <span className="font-semibold text-[#5C3B23] dark:text-[#F7F1E8]">
          QuizWise
        </span>
        {" "}• Learn Smarter with AI-Powered Adaptive Quizzes.
      </p>
    </footer>
  )
}