import { useState } from "react"

import { generateQuiz }
from "../../services/quizApi"

function Quiz() {

  const [topic, setTopic] = useState("")
  const [started, setStarted] = useState(false)
  const [questions, setQuestions] = useState([])
  const [loading, setLoading] = useState(false)
  const [selectedAnswers, setSelectedAnswers] =
    useState({})
  const [score, setScore] = useState(null)

  const startQuiz = async () => {

    if(topic.trim() === "") {

      alert("Please enter topic")
      return

    }

    setLoading(true)

    const generatedQuiz =
      await generateQuiz(topic)

    setQuestions(generatedQuiz)

    setLoading(false)

    setStarted(true)

  }

  const handleOptionChange = (
    questionIndex,
    option
  ) => {

    setSelectedAnswers({

      ...selectedAnswers,

      [questionIndex]: option

    })

  }

  const handleSubmitQuiz = () => {

    let totalScore = 0

    questions.forEach((question, index) => {

      if(
        selectedAnswers[index] ===
        question.answer
      ) {

        totalScore++

      }

    })

    setScore(totalScore)

    const quizHistory =
      JSON.parse(
        localStorage.getItem("quizHistory")
      ) || []

    const newQuiz = {

      topic,

      score: totalScore,

      total: questions.length,

      date: new Date().toLocaleString()

    }

    quizHistory.push(newQuiz)

    localStorage.setItem(

      "quizHistory",

      JSON.stringify(quizHistory)

    )

  }

  return (

    <div>

      <h1 className="text-4xl font-bold text-gray-800 mb-8">
        AI Quiz Generator 🧠
      </h1>

      {!started ? (

        <div className="bg-white border border-pink-100 shadow-xl p-8 rounded-3xl max-w-2xl">

          <label className="block text-gray-700 font-medium mb-3">
            Enter Quiz Topic
          </label>

          <input
            type="text"
            placeholder="Example: React"
            value={topic}
            onChange={(e) =>
              setTopic(e.target.value)
            }
            className="w-full bg-pink-50 border border-pink-200 text-gray-800 p-4 rounded-xl outline-none focus:border-pink-400 mb-6"
          />

          <button
            onClick={startQuiz}
            className="bg-pink-500 hover:bg-pink-600 transition-all duration-300 text-white px-8 py-4 rounded-xl shadow-lg"
          >
            Generate Quiz
          </button>

        </div>

      ) : (

        <div className="bg-white border border-pink-100 shadow-xl p-8 rounded-3xl">

          <h2 className="text-2xl text-pink-600 font-bold mb-6">
            Topic: {topic}
          </h2>

          <div className="space-y-8">

            {loading ? (

              <p className="text-gray-600">
                Generating Quiz...
              </p>

            ) : (

              questions.map((item, index) => (

                <div
                  key={index}
                  className="bg-pink-50 border border-pink-100 p-5 rounded-2xl"
                >

                  <h3 className="text-gray-800 text-lg font-semibold mb-4">

                    {index + 1}. {item.question}

                  </h3>

                  <div className="space-y-3">

                    {item.options.map(

                      (
                        option,
                        optionIndex
                      ) => (

                        <label
                          key={optionIndex}
                          className="flex items-center gap-3 text-gray-700 cursor-pointer"
                        >

                          <input
                            type="radio"
                            name={`q${index}`}
                            onChange={() =>
                              handleOptionChange(
                                index,
                                option
                              )
                            }
                            className="w-4 h-4 accent-pink-500"
                          />

                          {option}

                        </label>

                      )

                    )}

                  </div>

                </div>

              ))

            )}

          </div>

          <button
            onClick={handleSubmitQuiz}
            className="mt-8 bg-purple-500 hover:bg-purple-600 transition-all duration-300 text-white px-8 py-3 rounded-xl shadow-lg"
          >
            Submit Quiz
          </button>

          {score !== null && (

            <div className="mt-8 bg-gradient-to-r from-pink-100 to-purple-100 border border-pink-200 p-6 rounded-2xl">

              <h3 className="text-3xl font-bold text-pink-600">
                🏆 Your Score: {score}/{questions.length}
              </h3>

              <p className="text-gray-700 mt-2">
                Great job! Keep practicing to improve further.
              </p>

            </div>

          )}

        </div>

      )}

    </div>

  )

}

export default Quiz