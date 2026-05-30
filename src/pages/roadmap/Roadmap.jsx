import { useState } from "react"
import { generateRoadmap }
from "../../services/roadmapApi"

function Roadmap() {

  const [career, setCareer] = useState("")
  const [roadmap, setRoadmap] =
  useState("")
  const [loading, setLoading] =
  useState(false)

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

      <h1 className="text-4xl font-bold text-white mb-8">
        AI Roadmap Generator 🚀
      </h1>

      <div className="bg-slate-900 p-8 rounded-2xl max-w-3xl">

        <label className="block text-slate-300 mb-3">
          Enter Career Goal
        </label>

        <input
          type="text"
          placeholder="Example: Frontend Developer"
          value={career}
          onChange={(e) =>
            setCareer(e.target.value)
          }
          className="w-full bg-slate-800 text-white p-4 rounded-xl outline-none"
        />

<button
  onClick={handleGenerateRoadmap}
  className="mt-6 bg-indigo-500 hover:bg-indigo-600 transition-all duration-300 text-white px-8 py-3 rounded-xl"
>

  {loading
    ? "Generating..."
    : "Generate Roadmap"}

</button>
{roadmap && (

  <div className="mt-8 bg-slate-800 p-6 rounded-xl">

    <h2 className="text-2xl text-white font-semibold mb-4">
      AI Career Roadmap 🚀
    </h2>

    <p className="text-slate-300 whitespace-pre-wrap">
      {roadmap}
    </p>

  </div>

)}

      </div>

    </div>
  )
}

export default Roadmap