import { useState } from "react"
import { generateRoadmap }
from "../../services/roadmapApi"

function Roadmap() {

  const [career, setCareer] = useState("")
  const [roadmap, setRoadmap] = useState("")
  const [loading, setLoading] = useState(false)

  const handleGenerateRoadmap =
    async () => {

      if(career.trim() === "") {

        alert("Please enter career goal")

        return
      }

      setLoading(true)

      const result =
        await generateRoadmap(career)

      setRoadmap(result)

      setLoading(false)
    }

  return (

    <div>

      {/* Header */}

      <div className="mb-10">

        <h1 className="text-5xl font-extrabold bg-gradient-to-r from-pink-600 to-rose-500 bg-clip-text text-transparent">
          AI Career Roadmap 🚀
        </h1>

        <p className="text-gray-500 mt-3 text-lg">
          Generate a personalized learning roadmap for your dream career.
        </p>

      </div>

      {/* Input Card */}

      <div className="bg-white rounded-3xl p-8 shadow-lg border border-pink-100 max-w-4xl">

        <label className="block text-gray-700 font-semibold mb-3">
          Enter Career Goal
        </label>

        <input
          type="text"
          placeholder="Frontend Developer, React Developer, Data Analyst..."
          value={career}
          onChange={(e) =>
            setCareer(e.target.value)
          }
          className="w-full p-4 rounded-2xl border border-pink-200 focus:border-pink-500 focus:ring-2 focus:ring-pink-200 outline-none transition"
        />

        <button
          onClick={handleGenerateRoadmap}
          className="mt-6 bg-gradient-to-r from-pink-500 to-rose-500 hover:scale-105 transition-all duration-300 text-white px-8 py-4 rounded-2xl font-semibold shadow-lg"
        >

          {
            loading
              ? "Generating..."
              : "Generate Roadmap"
          }

        </button>

      </div>

      {/* Roadmap Result */}

      {roadmap && (

        <div className="mt-10 bg-white rounded-3xl p-8 shadow-lg border border-pink-100">

          <h2 className="text-3xl font-bold text-pink-600 mb-6">
            Your AI Career Roadmap 🎯
          </h2>

          <div className="bg-pink-50 p-6 rounded-2xl">

            <p className="text-gray-700 whitespace-pre-wrap leading-8">
              {roadmap}
            </p>

          </div>

        </div>

      )}

    </div>
  )
}

export default Roadmap