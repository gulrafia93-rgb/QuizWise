import { useEffect, useRef, useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { saveQuizAttempt } from '../services/quizAttemptsService'
import DifficultyBadge from '../components/DifficultyBadge'

export default function QuizSummary() {
  const location = useLocation()
  const navigate = useNavigate()
  const { user } = useAuth()

  const { topic, score, totalQuestions, difficultyReached } = location.state || {}

  const hasSaved = useRef(false)

  const [saveStatus, setSaveStatus] = useState('saving')


  useEffect(() => {
    if (!topic) {
      navigate('/')
      return
    }

    if (hasSaved.current) return

    hasSaved.current = true
    saveAttempt()

    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [topic])


  async function saveAttempt() {

    try {

      await saveQuizAttempt({
        userId: user.id,
        topic,
        score,
        totalQuestions,
        difficultyReached,
      })

      setSaveStatus('saved')

    } catch (err) {

      setSaveStatus('error')
      console.error(err)

    }

  }


  if (!topic) return null


  const percentage = Math.round((score / totalQuestions) * 100)


  const encouragement =
    percentage >= 80
      ? "Excellent work!"
      : percentage >= 50
      ? "Nice progress!"
      : "Keep practicing!"



  return (

    <div className="
  max-w-lg
  mx-auto
  p-6
  sm:p-8
  text-center
  bg-[#FCFAF7]
  dark:bg-[#2D221B]
  border
  border-[#E9DDCC]
  dark:border-[#5A4333]
  rounded-2xl
  shadow-xl
">


      <h1 className="
        text-2xl 
        sm:text-3xl 
        font-bold 
        mb-1 
       text-[#5C3B23] dark:text-[#F7F1E8]
      ">
        Quiz Complete!
      </h1>



      <p className="
       text-[#8B6A4F] dark:text-[#D8C8B5]
        mb-6 
        truncate
      ">
        Topic: {topic}
      </p>



      <div className="
  bg-[#F7F1E8]
  dark:bg-[#3B2E26]
  rounded-2xl
  p-8
  mb-6
  space-y-3
  border
  border-[#D8C8B5]
  shadow-md
">

        <p className="
          text-4xl 
          font-bold 
         text-[#5C3B23] dark:text-[#F7F1E8]
        ">
          {score} / {totalQuestions}
        </p>



        <p className="
          text-sm 
          text-[#8B6A4F] dark:text-[#D8C8B5]
        ">
          {encouragement}
        </p>



        <div className="
          flex 
          items-center 
          justify-center 
          gap-2 
          pt-2
        ">

          <span className="
            text-sm 
           text-[#8B6A4F] dark:text-[#D8C8B5]
          ">
            Highest difficulty reached:
          </span>


          <DifficultyBadge difficulty={difficultyReached} />

        </div>


      </div>



      {
        saveStatus === 'error' && (

          <p className="text-xs text-red-500 mb-4">
            Couldn't save this result to your history, but your score above is accurate.
          </p>

        )
      }



      <div className="
        flex 
        flex-col 
        sm:flex-row 
        gap-3 
        justify-center
      ">


        <button
          onClick={() => navigate('/')}
        className="
px-6
py-3
rounded-xl
font-semibold
text-white
bg-gradient-to-r
from-[#7A5230]
to-[#9A6A42]
hover:from-[#694528]
hover:to-[#7A5230]
transition-all
shadow-md
hover:shadow-lg
active:scale-[0.98]
"
        >
          Take Another Quiz
        </button>



        <button
          onClick={() => navigate('/dashboard')}
         className="
bg-[#F7F1E8]
text-[#5C3B23]
border
border-[#D8C8B5]
rounded-xl
px-6
py-3
font-semibold
hover:bg-[#E9DDCC]
transition-all
shadow-sm
hover:shadow-md
active:scale-[0.98]
dark:bg-[#3B2E26]
dark:text-[#F7F1E8]
dark:border-[#5A4333]
"
        >
          View Dashboard
        </button>


      </div>


    </div>

  )
}