import { useEffect, useState } from "react"

function History() {

  const [history, setHistory] = useState([])

  useEffect(() => {

    const savedHistory =
      JSON.parse(
        localStorage.getItem("interviewHistory")
      ) || []

    setHistory(savedHistory)

  }, [])

  return (
    <div>

      <h1 className="text-4xl font-bold text-white mb-8">
        Interview History 📚
      </h1>

      <div className="space-y-5">

        {history.length === 0 ? (

          <div className="bg-slate-900 p-6 rounded-2xl text-slate-300">
            No interview history found.
          </div>

        ) : (

          history.map((item, index) => (

            <div
              key={index}
              className="bg-slate-900 p-6 rounded-2xl"
            >

              <h2 className="text-2xl text-white font-semibold mb-3">
                {item.role}
              </h2>

              <p className="text-slate-300 mb-2">
                Difficulty: {item.difficulty}
              </p>

              <p className="text-slate-300 mb-2">
                Score: {item.score}/50
              </p>

              <p className="text-slate-400 text-sm">
                {item.date}
              </p>

            </div>

          ))

        )}

      </div>

    </div>
  )
}

export default History