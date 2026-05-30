import { Link } from "react-router-dom"
import { useEffect, useState } from "react"

function Home() {

  const user =
    JSON.parse(
      localStorage.getItem("user")
    )

  const [stats, setStats] = useState({

    interviews: 0,

    quizzes: 0,

    resumes: 0,

    highestScore: 0

  })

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

    const highestScore =

      interviewHistory.length > 0

        ? Math.max(
            ...interviewHistory.map(
              (item) => item.score
            )
          )

        : 0

    setStats({

      interviews:
        interviewHistory.length,

      quizzes:
        quizHistory.length,

      resumes:
        resumeHistory.length,

      highestScore

    })

  }, [])

  return (

    <div>

      {/* Welcome Section */}

      <div className="bg-slate-900 p-8 rounded-2xl mb-8">

        <h1 className="text-4xl font-bold text-white mb-3">

          Welcome {user?.email || "User"} 👋

        </h1>

        <p className="text-slate-400">

          Practice interviews, generate quizzes,
          analyze resumes and track your progress.

        </p>

      </div>

      {/* Real Stats */}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">

        <div className="bg-slate-900 p-6 rounded-2xl">

          <h3 className="text-slate-400">
            Total Interviews
          </h3>

          <p className="text-5xl text-white font-bold mt-3">
            {stats.interviews}
          </p>

        </div>

        <div className="bg-slate-900 p-6 rounded-2xl">

          <h3 className="text-slate-400">
            Total Quizzes
          </h3>

          <p className="text-5xl text-white font-bold mt-3">
            {stats.quizzes}
          </p>

        </div>

        <div className="bg-slate-900 p-6 rounded-2xl">

          <h3 className="text-slate-400">
            Resumes Analyzed
          </h3>

          <p className="text-5xl text-white font-bold mt-3">
            {stats.resumes}
          </p>

        </div>

        <div className="bg-slate-900 p-6 rounded-2xl">

          <h3 className="text-slate-400">
            Highest Score
          </h3>

          <p className="text-5xl text-white font-bold mt-3">
            {stats.highestScore}
          </p>

        </div>

      </div>

      {/* Quick Actions */}

      <h2 className="text-2xl text-white font-bold mb-5">

        Quick Actions 🚀

      </h2>

      <div className="grid md:grid-cols-4 gap-6 mb-10">

        <Link
          to="/mockinterview"
          className="bg-indigo-500 p-6 rounded-2xl text-white hover:scale-105 transition"
        >
          🎤 Start Interview
        </Link>

        <Link
          to="/quiz"
          className="bg-green-500 p-6 rounded-2xl text-white hover:scale-105 transition"
        >
          🧠 Generate Quiz
        </Link>

        <Link
          to="/resume"
          className="bg-orange-500 p-6 rounded-2xl text-white hover:scale-105 transition"
        >
          📄 Analyze Resume
        </Link>

        <Link
          to="/aichat"
          className="bg-pink-500 p-6 rounded-2xl text-white hover:scale-105 transition"
        >
          🤖 Ask AI Mentor
        </Link>

      </div>

      {/* Recent Activity */}

      <div className="bg-slate-900 p-6 rounded-2xl">

        <h2 className="text-2xl text-white mb-5">

          Recent Activity

        </h2>

        <div className="space-y-3">

          <p className="text-slate-300">
            🎤 Interviews Completed: {stats.interviews}
          </p>

          <p className="text-slate-300">
            🧠 Quizzes Attempted: {stats.quizzes}
          </p>

          <p className="text-slate-300">
            📄 Resumes Analyzed: {stats.resumes}
          </p>

          <p className="text-slate-300">
            🏆 Highest Score: {stats.highestScore}
          </p>

        </div>

      </div>

    </div>

  )
}

export default Home