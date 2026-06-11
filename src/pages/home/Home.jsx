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

      <div className="bg-white border border-pink-100 shadow-xl p-8 rounded-3xl mb-8">

        <h1 className="text-4xl font-bold text-gray-800 mb-3">

          Welcome {user?.email || "User"} 👋

        </h1>

        <p className="text-gray-500">

          Practice interviews, generate quizzes,
          analyze resumes and track your progress.

        </p>

      </div>

      {/* Stats */}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">

        <div className="bg-pink-100 p-6 rounded-3xl shadow-md">

          <h3 className="text-gray-600">
            Total Interviews
          </h3>

          <p className="text-5xl text-pink-600 font-bold mt-3">
            {stats.interviews}
          </p>

        </div>

        <div className="bg-rose-100 p-6 rounded-3xl shadow-md">

          <h3 className="text-gray-600">
            Total Quizzes
          </h3>

          <p className="text-5xl text-rose-600 font-bold mt-3">
            {stats.quizzes}
          </p>

        </div>

        <div className="bg-purple-100 p-6 rounded-3xl shadow-md">

          <h3 className="text-gray-600">
            Resumes Analyzed
          </h3>

          <p className="text-5xl text-purple-600 font-bold mt-3">
            {stats.resumes}
          </p>

        </div>

        <div className="bg-fuchsia-100 p-6 rounded-3xl shadow-md">

          <h3 className="text-gray-600">
            Highest Score
          </h3>

          <p className="text-5xl text-fuchsia-600 font-bold mt-3">
            {stats.highestScore}
          </p>

        </div>

      </div>

      {/* Quick Actions */}

      <h2 className="text-2xl text-gray-800 font-bold mb-5">

        Quick Actions 🚀

      </h2>

      <div className="grid md:grid-cols-4 gap-6 mb-10">

        <Link
          to="/mockinterview"
          className="bg-pink-500 p-6 rounded-3xl text-white hover:scale-105 transition-all duration-300 shadow-lg"
        >
          🎤 Start Interview
        </Link>

        <Link
          to="/quiz"
          className="bg-rose-500 p-6 rounded-3xl text-white hover:scale-105 transition-all duration-300 shadow-lg"
        >
          🧠 Generate Quiz
        </Link>

        <Link
          to="/resume"
          className="bg-purple-500 p-6 rounded-3xl text-white hover:scale-105 transition-all duration-300 shadow-lg"
        >
          📄 Analyze Resume
        </Link>

        <Link
          to="/aichat"
          className="bg-fuchsia-500 p-6 rounded-3xl text-white hover:scale-105 transition-all duration-300 shadow-lg"
        >
          🤖 Ask AI Mentor
        </Link>

      </div>

      {/* Recent Activity */}

      <div className="bg-white border border-pink-100 shadow-xl p-6 rounded-3xl">

        <h2 className="text-2xl text-gray-800 font-bold mb-5">

          Recent Activity 📈

        </h2>

        <div className="space-y-4">

          <div className="bg-pink-50 p-4 rounded-xl">
            🎤 Interviews Completed: {stats.interviews}
          </div>

          <div className="bg-rose-50 p-4 rounded-xl">
            🧠 Quizzes Attempted: {stats.quizzes}
          </div>

          <div className="bg-purple-50 p-4 rounded-xl">
            📄 Resumes Analyzed: {stats.resumes}
          </div>

          <div className="bg-fuchsia-50 p-4 rounded-xl">
            🏆 Highest Score: {stats.highestScore}
          </div>

        </div>

      </div>

    </div>

  )
}

export default Home