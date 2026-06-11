import { useEffect, useState } from "react"

function History() {

  const [interviews, setInterviews] =
    useState([])

  const [quizzes, setQuizzes] =
    useState([])

  const [resumes, setResumes] =
    useState([])

  useEffect(() => {

    const interviewHistory =
      JSON.parse(
        localStorage.getItem(
          "interviewHistory"
        )
      ) || []

    const quizHistory =
      JSON.parse(
        localStorage.getItem(
          "quizHistory"
        )
      ) || []

    const resumeHistory =
      JSON.parse(
        localStorage.getItem(
          "resumeHistory"
        )
      ) || []

    setInterviews(interviewHistory)

    setQuizzes(quizHistory)

    setResumes(resumeHistory)

  }, [])

  return (

    <div>

      <h1 className="text-4xl font-bold text-gray-800 mb-8">
        Activity History 📚
      </h1>

      {/* Interview History */}

      <div className="mb-10">

        <h2 className="text-2xl font-bold text-pink-600 mb-4">
          🎤 Interview History
        </h2>

        {interviews.length === 0 ? (

          <div className="bg-white border border-pink-100 shadow-lg p-6 rounded-3xl text-gray-500">

            No interview history found.

          </div>

        ) : (

          <div className="space-y-4">

            {interviews
              .slice()
              .reverse()
              .map((item, index) => (

                <div
                  key={index}
                  className="bg-white border border-pink-100 shadow-lg p-6 rounded-3xl"
                >

                  <h3 className="text-xl font-bold text-gray-800 mb-2">
                    {item.role}
                  </h3>

                  <p className="text-gray-600">
                    Difficulty: {item.difficulty}
                  </p>

                  <p className="text-pink-600 font-semibold">
                    Score: {item.score}/50
                  </p>

                  <p className="text-sm text-gray-500 mt-2">
                    {item.date}
                  </p>

                </div>

              ))}

          </div>

        )}

      </div>

      {/* Quiz History */}

      <div className="mb-10">

        <h2 className="text-2xl font-bold text-purple-600 mb-4">
          🧠 Quiz History
        </h2>

        {quizzes.length === 0 ? (

          <div className="bg-white border border-pink-100 shadow-lg p-6 rounded-3xl text-gray-500">

            No quiz history found.

          </div>

        ) : (

          <div className="space-y-4">

            {quizzes
              .slice()
              .reverse()
              .map((quiz, index) => (

                <div
                  key={index}
                  className="bg-white border border-purple-100 shadow-lg p-6 rounded-3xl"
                >

                  <h3 className="text-xl font-bold text-gray-800">
                    {quiz.topic}
                  </h3>

                  <p className="text-purple-600 font-semibold mt-2">
                    Score: {quiz.score}/{quiz.total}
                  </p>

                  <p className="text-sm text-gray-500 mt-2">
                    {quiz.date}
                  </p>

                </div>

              ))}

          </div>

        )}

      </div>

      {/* Resume History */}

      <div>

        <h2 className="text-2xl font-bold text-pink-600 mb-4">
          📄 Resume Analysis History
        </h2>

        {resumes.length === 0 ? (

          <div className="bg-white border border-pink-100 shadow-lg p-6 rounded-3xl text-gray-500">

            No resume analysis found.

          </div>

        ) : (

          <div className="space-y-4">

            {resumes
              .slice()
              .reverse()
              .map((resume, index) => (

                <div
                  key={index}
                  className="bg-white border border-pink-100 shadow-lg p-6 rounded-3xl"
                >

                  <p className="text-gray-700">
                    Resume analyzed successfully.
                  </p>

                  <p className="text-sm text-gray-500 mt-2">
                    {resume.date}
                  </p>

                </div>

              ))}

          </div>

        )}

      </div>

    </div>

  )

}

export default History