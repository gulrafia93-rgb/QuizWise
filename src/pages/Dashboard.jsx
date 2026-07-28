import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { getQuizAttempts } from '../services/quizAttemptsService'
import DifficultyBadge from '../components/DifficultyBadge'
import ProgressChart from '../components/ProgressChart'

export default function Dashboard() {

  const { user } = useAuth()
  const navigate = useNavigate()

  const [attempts, setAttempts] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')


  useEffect(() => {
    loadAttempts()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])


  async function loadAttempts() {

    setLoading(true)
    setError('')

    try {

      const data = await getQuizAttempts(user.id)
      setAttempts(data)

    } catch (err) {

      setError('Could not load your quiz history right now.')
      console.error(err)

    } finally {

      setLoading(false)

    }

  }



  if (loading) {

    return (

      <div className="
        max-w-2xl 
        mx-auto 
        p-6 
        sm:p-8
        bg-[#FCFAF7]
dark:bg-[#2D221B]
border
border-[#E9DDCC]
dark:border-[#5A4333]
rounded-2xl
shadow-xl
      ">

        <div className="animate-pulse space-y-4">

          <div className="h-8 bg-[#F7F1E8]
dark:bg-[#3B2E26] rounded w-48"></div>

          <div className="h-64 bg-[#FAEBD7] rounded-lg"></div>

          <div className="h-16 bg-[#FAEBD7] rounded-lg"></div>

          <div className="h-16 bg-[#FAEBD7] rounded-lg"></div>

        </div>

      </div>

    )
  }



  if (error) {

    return (

      <div className="
        max-w-2xl 
        mx-auto 
        p-8 
        text-center
        bg-[#FCFAF7]
dark:bg-[#2D221B]
border
border-[#E9DDCC]
dark:border-[#5A4333]
rounded-2xl
shadow-xl
      ">

        <p className="text-red-600 mb-4">
          {error}
        </p>


        <button

          onClick={loadAttempts}

          className="
         bg-gradient-to-r
from-[#7A5230]
to-[#9A6A42]
text-white
rounded-xl
px-6
py-3
font-semibold
hover:from-[#694528]
hover:to-[#7A5230]
transition-all
shadow-md
hover:shadow-lg
          "
        >
          Try Again
        </button>


      </div>

    )
  }



  if (attempts.length === 0) {

    return (

      <div className="
        max-w-2xl 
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
          mb-2
          text-[#5C3B23]
dark:text-[#F7F1E8]
        ">
          Your Progress
        </h1>


        <p className="
          text-[#8B6A4F]
dark:text-[#D8C8B5]
          mb-6
        ">
          You haven't completed any quizzes yet — your first result will show up here.
        </p>



        <button

          onClick={() => navigate('/')}

          className="
          bg-gradient-to-r
from-[#7A5230]
to-[#9A6A42]
text-white
rounded-xl
px-6
py-3
font-semibold
hover:from-[#694528]
hover:to-[#7A5230]
shadow-md
hover:shadow-lg
transition-all
          "
        >
          Start Your First Quiz
        </button>


      </div>

    )
  }




  return (

    <div className="
      max-w-2xl 
      mx-auto 
      p-6 
      sm:p-8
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
        mb-6
        text-[#9d5c00]
      ">
        Your Progress
      </h1>




      <div className="
        
        rounded-xl
        p-4
        mb-8
      bg-[#F7F1E8]
dark:bg-[#3B2E26]
border
border-[#D8C8B5]
dark:border-[#5A4333]
shadow-sm
      ">

        <ProgressChart attempts={attempts} />

      </div>





      <h2 className="
        text-lg 
        font-semibold 
        mb-3
       text-[#5C3B23]
dark:text-[#F7F1E8]
      ">
        Recent Attempts
      </h2>




      <div className="space-y-3">


        {
          attempts.map((attempt)=>(


            <div

              key={attempt.id}

              className="
              flex
              items-center
              justify-between
              bg-[#F7F1E8]
dark:bg-[#3B2E26]
border
border-[#D8C8B5]
dark:border-[#5A4333]
rounded-xl
hover:bg-[#EFE3D4]
dark:hover:bg-[#46362D]
shadow-sm
transition-all
              px-4
              py-3
              transition-colors
              "

            >


              <div className="
                min-w-0
                flex-1
                mr-3
              ">


                <p className="
                  font-medium
                 text-[#5C3B23]
dark:text-[#F7F1E8]
                  truncate
                ">
                  {attempt.topic}
                </p>


                <p className="text-xs text-[#8B6A4F]
dark:text-[#D8C8B5]">

                  {new Date(
                    attempt.completed_at
                  ).toLocaleDateString()}

                </p>


              </div>




              <div className="
                flex
                items-center
                gap-3
                shrink-0
              ">


                <DifficultyBadge 
                  difficulty={attempt.difficulty_reached}
                />



                <span className="
                  font-semibold
                 text-[#7A5230]
dark:text-[#F7F1E8]
                  min-w-[3rem]
                  text-right
                ">

                  {attempt.score}/{attempt.total_questions}

                </span>


              </div>



            </div>


          ))
        }


      </div>



    </div>

  )
}