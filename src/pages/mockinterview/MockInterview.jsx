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
        difficulty
      )

    setQuestion(generatedQuestion)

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
        difficulty
      )

    setQuestion(nextQuestion)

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

      <h1 className="text-4xl font-bold text-white mb-8">
        AI Voice Interview 🎤
      </h1>

      {!started ? (

        <div className="bg-slate-900 p-8 rounded-2xl max-w-2xl">

          <div className="mb-6">

            <label className="block text-slate-300 mb-2">
              Select Role
            </label>

            <select
              value={role}
              onChange={(e) =>
                setRole(e.target.value)
              }
              className="w-full bg-slate-800 text-white p-4 rounded-xl outline-none"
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

            <label className="block text-slate-300 mb-2">
              Difficulty Level
            </label>

            <select
              value={difficulty}
              onChange={(e) =>
                setDifficulty(
                  e.target.value
                )
              }
              className="w-full bg-slate-800 text-white p-4 rounded-xl outline-none"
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
            className="bg-indigo-500 hover:bg-indigo-600 transition-all duration-300 text-white px-8 py-4 rounded-xl"
          >
            Start Interview
          </button>

        </div>

      ) : (

        <div className="bg-slate-900 p-8 rounded-2xl">

          <h2 className="text-2xl text-white font-semibold mb-4">
            Interview Started 🚀
          </h2>

          <p className="text-slate-300 mb-2">
            Role: {role}
          </p>

          <p className="text-slate-300 mb-6">
            Difficulty: {difficulty}
          </p>

          <div className="flex justify-between mb-6">

            <p className="text-slate-300">
              Question {questionCount}/5
            </p>

            <p className="text-slate-300">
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
            className="mt-4 bg-yellow-500 hover:bg-yellow-600 transition-all duration-300 text-white px-6 py-3 rounded-xl"
          >
            🔊 Hear Question
          </button>

          <textarea
            placeholder="Type your answer..."
            value={answer}
            onChange={(e) =>
              setAnswer(e.target.value)
            }
            className="w-full mt-6 bg-slate-800 text-white p-4 rounded-xl h-40 outline-none"
          />

      
          <div>

            <button
              onClick={handleSubmitAnswer}
              className="mt-5 bg-indigo-500 hover:bg-indigo-600 transition-all duration-300 text-white px-8 py-3 rounded-xl"
            >
              Submit Answer
            </button>

          </div>

          {feedback && (

            <div className="mt-8 bg-slate-800 p-5 rounded-xl">

              <h3 className="text-xl text-white font-semibold mb-4">
                AI Feedback 📊
              </h3>

              <p className="text-slate-300 whitespace-pre-wrap">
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

            <div className="mt-8 bg-slate-800 p-6 rounded-xl">

              <h2 className="text-3xl text-white font-bold mb-4">
                Interview Completed 🎉
              </h2>

              <p className="text-slate-300 text-lg">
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