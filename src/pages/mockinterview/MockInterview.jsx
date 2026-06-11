import { useState } from "react"

import {
  generateInterviewQuestion,
  evaluateAnswer
} from "../../services/interviewApi"

function MockInterview() {

  const [role, setRole] = useState("")

  const [difficulty, setDifficulty] =
    useState("")

  const [started, setStarted] =
    useState(false)

  const [question, setQuestion] =
    useState("")

  const [loading, setLoading] =
    useState(false)

  const [answer, setAnswer] =
    useState("")

  const [feedback, setFeedback] =
    useState("")

    const [askedQuestions, setAskedQuestions] =
  useState([])

  const [score, setScore] =
    useState(0)

  const [questionCount, setQuestionCount] =
    useState(1)

  const [
    interviewCompleted,
    setInterviewCompleted
  ] = useState(false)

  // TEXT TO SPEECH

  const speakQuestion = (text) => {

    const speech =
      new SpeechSynthesisUtterance(text)

    speech.lang = "en-US"

    window.speechSynthesis.speak(speech)

  }

  // SPEECH TO TEXT

  const startVoiceInput = () => {

  const SpeechRecognition =

    window.SpeechRecognition ||
    window.webkitSpeechRecognition

  if(!SpeechRecognition) {

    alert(
      "Speech Recognition not supported in this browser"
    )

    return

  }

  const recognition =
    new SpeechRecognition()

  recognition.lang = "en-US"

  recognition.continuous = false

  recognition.interimResults = false

  recognition.start()

  recognition.onstart = () => {

    alert(
      "Voice recognition started 🎤"
    )

  }

  recognition.onresult = (event) => {

    const transcript =
      event.results[0][0].transcript

    setAnswer(transcript)

  }

  recognition.onerror = (event) => {

    console.log(event.error)

    alert(
      "Error: " + event.error
    )

  }

}

  const startInterview = async () => {

    if(!role || !difficulty) {

      alert("Please fill all fields")

      return

    }

    setLoading(true)

const generatedQuestion =
  await generateInterviewQuestion(
    role,
    difficulty,
    []
  )

    setQuestion(generatedQuestion)

    setAskedQuestions([generatedQuestion])

    speakQuestion(generatedQuestion)

    setLoading(false)

    setStarted(true)

  }

  const handleSubmitAnswer = async () => {

    if(answer.trim() === "") {

      alert("Please enter your answer")

      return

    }

    setLoading(true)

    const evaluation =

      await evaluateAnswer(
        question,
        answer
      )

    setFeedback(evaluation)

    const scoreMatch =
      evaluation.match(/(\d+)\/10/)

    if(scoreMatch) {

      setScore(
        (prev) =>
          prev + Number(scoreMatch[1])
      )

    }

    setLoading(false)

  }

  const handleNextQuestion = async () => {

    if(questionCount >= 5) {

      const interviewData = {

        role,

        difficulty,

        score,

        date:
          new Date().toLocaleString()

      }

      const previousHistory =

        JSON.parse(
          localStorage.getItem(
            "interviewHistory"
          )
        ) || []

      localStorage.setItem(

        "interviewHistory",

        JSON.stringify([

          ...previousHistory,

          interviewData

        ])

      )

      setInterviewCompleted(true)

      return

    }

    setLoading(true)

const nextQuestion =
  await generateInterviewQuestion(
    role,
    difficulty,
    askedQuestions
  )
    setQuestion(nextQuestion)

    setAskedQuestions(prev => [
  ...prev,
  nextQuestion
])

    speakQuestion(nextQuestion)

    setAnswer("")

    setFeedback("")

    setQuestionCount(
      (prev) => prev + 1
    )

    setLoading(false)

  }

  return (

    <div>

<h1 className="text-4xl font-bold text-gray-800 mb-8">
  AI Voice Interview 🎤
</h1>

      {!started ? (

        <div className="bg-white border border-pink-100 shadow-xl p-8 rounded-3xl max-w-2xl">
          <div className="block text-gray-700 font-medium mb-2">

            <label className="block text-gray-700 font-medium mb-2">
              Select Role
            </label>

            <select
              value={role}
              onChange={(e) =>
                setRole(e.target.value)
              }
              className="w-full bg-pink-50 border border-pink-200 text-gray-800 p-4 rounded-xl outline-none focus:border-pink-400"
            >

              <option value="">
                Choose Role
              </option>

              <option>
                Frontend Developer
              </option>

              <option>
                React Developer
              </option>

              <option>
                Full Stack Developer
              </option>

              <option>
                Java Developer
              </option>

              <option>
                Python Developer
              </option>

            </select>

          </div>

          <div className="mb-6">

            <label className="block text-gray-700 font-medium mb-2">
              Difficulty Level
            </label>

            <select
              value={difficulty}
              onChange={(e) =>
                setDifficulty(
                  e.target.value
                )
              }
              className="w-full bg-pink-50 border border-pink-200 text-gray-800 p-4 rounded-xl outline-none focus:border-pink-400"
            >

              <option value="">
                Choose Difficulty
              </option>

              <option>Easy</option>

              <option>Medium</option>

              <option>Hard</option>

            </select>

          </div>

          <button
            onClick={startInterview}
            className="bg-pink-500 hover:bg-pink-600 transition-all duration-300 text-white px-8 py-4 rounded-xl shadow-lg"
          >
            Start Interview
          </button>

        </div>

      ) : (

        <div className="bg-white border border-pink-100 shadow-xl p-8 rounded-3xl">

          <h2 className="text-2xl text-gray-800 font-semibold mb-4">
            Interview Started 🚀
          </h2>

          <p className="text-gray-600">
            Role: {role}
          </p>

          <p className="text-gray-600">
            Difficulty: {difficulty}
          </p>

          <div className="bg-pink-50 border border-pink-200 p-5 rounded-2xl text-gray-800">

            <p className="text-gray-600">
              Question {questionCount}/5
            </p>

            <p className="text-gray-600">
              Score: {score}
            </p>

          </div>

          <div className="bg-slate-800 p-5 rounded-xl text-white">

            {loading
              ? "Generating Question..."
              : question}

          </div>

          <button
            onClick={() =>
              speakQuestion(question)
            }
            className="mt-4 bg-purple-500 hover:bg-purple-600 transition-all duration-300 text-white px-6 py-3 rounded-xl shadow-md"
          >
            🔊 Hear Question
          </button>

          <textarea
            placeholder="Type your answer..."
            value={answer}
            onChange={(e) =>
              setAnswer(e.target.value)
            }
            className="w-full mt-6 bg-pink-50 border border-pink-200 text-gray-800 p-4 rounded-xl h-40 outline-none focus:border-pink-400"
          />

      
          <div>

            <button
              onClick={handleSubmitAnswer}
              className="mt-5 bg-pink-500 hover:bg-pink-600 transition-all duration-300 text-white px-8 py-3 rounded-xl shadow-lg"
            >
              Submit Answer
            </button>

          </div>

          {feedback && (

            <div className="mt-8 bg-purple-50 border border-purple-200 p-5 rounded-2xl">

              <h3 className="text-xl text-purple-700 font-semibold mb-4">
                AI Feedback 📊
              </h3>

              <p className="text-gray-700 whitespace-pre-wrap">
                {feedback}
              </p>

            </div>

          )}

          {feedback &&
            !interviewCompleted && (

            <button
              onClick={
                handleNextQuestion
              }
              className="mt-5 bg-green-500 hover:bg-green-600 transition-all duration-300 text-white px-8 py-3 rounded-xl"
            >
              Next Question
            </button>

          )}

          {interviewCompleted && (

           <div className="mt-8 bg-pink-50 border border-pink-200 p-6 rounded-2xl">

              <h2 className="text-3xl text-pink-600 font-bold mb-4">
                Interview Completed 🎉
              </h2>

              <p className="text-gray-700 text-lg font-medium">
                Final Score:
                {" "}
                {score}/50
              </p>

            </div>

          )}

        </div>

      )}

    </div>

  )
}

export default MockInterview