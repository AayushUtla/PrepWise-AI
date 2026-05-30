import { useEffect, useState } from "react"

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer
} from "recharts"

function Analytics() {

  const [interviewHistory, setInterviewHistory] =
    useState([])

  const [quizHistory, setQuizHistory] =
    useState([])

  useEffect(() => {

    const savedInterviews =
      JSON.parse(
        localStorage.getItem(
          "interviewHistory"
        )
      ) || []

    const savedQuizzes =
      JSON.parse(
        localStorage.getItem(
          "quizHistory"
        )
      ) || []

    setInterviewHistory(savedInterviews)

    setQuizHistory(savedQuizzes)

  }, [])

  // Interview Stats

  const totalInterviews =
    interviewHistory.length

  const interviewScores =
    interviewHistory.map(
      (item) => item.score
    )

  const highestInterviewScore =
    interviewScores.length > 0
      ? Math.max(...interviewScores)
      : 0

  const averageInterviewScore =
    interviewScores.length > 0
      ? (
          interviewScores.reduce(
            (a, b) => a + b,
            0
          ) / interviewScores.length
        ).toFixed(1)
      : 0

  // Quiz Stats

  const totalQuizzes =
    quizHistory.length

  const quizScores =
    quizHistory.map(
      (item) => item.score
    )

  const highestQuizScore =
    quizScores.length > 0
      ? Math.max(...quizScores)
      : 0

  const averageQuizScore =
    quizScores.length > 0
      ? (
          quizScores.reduce(
            (a, b) => a + b,
            0
          ) / quizScores.length
        ).toFixed(1)
      : 0

  // Chart Data

  const chartData = [

    ...interviewHistory.map(
      (item, index) => ({

        name: `Interview ${index + 1}`,

        score: item.score

      })
    ),

    ...quizHistory.map(
      (item, index) => ({

        name: `Quiz ${index + 1}`,

        score: item.score

      })
    )

  ]

  return (

    <div>

      <h1 className="text-4xl font-bold text-white mb-8">
        Analytics Dashboard 📊
      </h1>

      {/* STATS */}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">

        <div className="bg-slate-900 p-6 rounded-2xl">

          <h2 className="text-slate-400 text-lg mb-2">
            Total Interviews
          </h2>

          <p className="text-4xl font-bold text-white">
            {totalInterviews}
          </p>

        </div>

        <div className="bg-slate-900 p-6 rounded-2xl">

          <h2 className="text-slate-400 text-lg mb-2">
            Avg Interview Score
          </h2>

          <p className="text-4xl font-bold text-white">
            {averageInterviewScore}
          </p>

        </div>

        <div className="bg-slate-900 p-6 rounded-2xl">

          <h2 className="text-slate-400 text-lg mb-2">
            Total Quizzes
          </h2>

          <p className="text-4xl font-bold text-white">
            {totalQuizzes}
          </p>

        </div>

        <div className="bg-slate-900 p-6 rounded-2xl">

          <h2 className="text-slate-400 text-lg mb-2">
            Avg Quiz Score
          </h2>

          <p className="text-4xl font-bold text-white">
            {averageQuizScore}
          </p>

        </div>

      </div>

      {/* HIGHEST SCORES */}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">

        <div className="bg-slate-900 p-6 rounded-2xl">

          <h2 className="text-slate-400 text-lg mb-2">
            Highest Interview Score
          </h2>

          <p className="text-4xl font-bold text-white">
            {highestInterviewScore}
          </p>

        </div>

        <div className="bg-slate-900 p-6 rounded-2xl">

          <h2 className="text-slate-400 text-lg mb-2">
            Highest Quiz Score
          </h2>

          <p className="text-4xl font-bold text-white">
            {highestQuizScore}
          </p>

        </div>

      </div>

      {/* PERFORMANCE CHART */}

      <div className="bg-slate-900 p-6 rounded-2xl mt-10">

        <h2 className="text-2xl text-white font-semibold mb-6">
          Overall Performance 📈
        </h2>

        <div className="w-full h-80">

          <ResponsiveContainer
            width="100%"
            height="100%"
          >

            <BarChart data={chartData}>

              <XAxis dataKey="name" />

              <YAxis />

              <Tooltip />

              <Bar dataKey="score" />

            </BarChart>

          </ResponsiveContainer>

        </div>

      </div>

      {/* RECENT ACTIVITY */}

      <div className="bg-slate-900 p-6 rounded-2xl mt-10">

        <h2 className="text-2xl text-white font-semibold mb-6">
          Recent Quiz Activity 🕒
        </h2>

        <div className="space-y-4">

          {quizHistory.length === 0 ? (

            <p className="text-slate-400">
              No quiz attempts yet
            </p>

          ) : (

            quizHistory
              .slice()
              .reverse()
              .map((quiz, index) => (

                <div
                  key={index}
                  className="bg-slate-800 p-4 rounded-xl"
                >

                  <p className="text-white">
                    Topic: {quiz.topic}
                  </p>

                  <p className="text-slate-300">
                    Score: {quiz.score}/
                    {quiz.total}
                  </p>

                  <p className="text-slate-400 text-sm">
                    {quiz.date}
                  </p>

                </div>

              ))

          )}

        </div>

      </div>

    </div>

  )
}

export default Analytics