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

      <h1 className="text-4xl font-bold text-white mb-8">
        AI Quiz Generator 🧠
      </h1>

      {!started ? (

        <div className="bg-slate-900 p-8 rounded-2xl max-w-2xl">

          <label className="block text-slate-300 mb-3">
            Enter Quiz Topic
          </label>

          <input
            type="text"
            placeholder="Example: React"
            value={topic}
            onChange={(e) =>
              setTopic(e.target.value)
            }
            className="w-full bg-slate-800 text-white p-4 rounded-xl outline-none mb-6"
          />

          <button
            onClick={startQuiz}
            className="bg-indigo-500 hover:bg-indigo-600 transition-all duration-300 text-white px-8 py-4 rounded-xl"
          >
            Generate Quiz
          </button>

        </div>

      ) : (

        <div className="bg-slate-900 p-8 rounded-2xl">

          <h2 className="text-2xl text-white font-semibold mb-6">
            Topic: {topic}
          </h2>

          <div className="space-y-8">

            {loading ? (

              <p className="text-slate-300">
                Generating Quiz...
              </p>

            ) : (

              questions.map((item, index) => (

                <div key={index}>

                  <h3 className="text-white text-lg mb-4">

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
                          className="flex items-center gap-3 text-slate-300"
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
            className="mt-8 bg-green-500 hover:bg-green-600 transition-all duration-300 text-white px-8 py-3 rounded-xl"
          >
            Submit Quiz
          </button>

          {score !== null && (

            <div className="mt-8 bg-slate-800 p-5 rounded-xl">

              <h3 className="text-2xl text-white font-bold">
                Your Score: {score}/
                {questions.length}
              </h3>

            </div>

          )}

        </div>

      )}

    </div>

  )
}

export default Quiz