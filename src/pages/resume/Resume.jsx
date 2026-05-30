import { useState } from "react"

import * as pdfjsLib from "pdfjs-dist"

import pdfWorker from "pdfjs-dist/build/pdf.worker?url"
import { analyzeResume } from "../../services/resumeApi"

pdfjsLib.GlobalWorkerOptions.workerSrc =
  pdfWorker

function Resume() {

  const [resumeText, setResumeText] = useState("")
  const [feedback, setFeedback] = useState("")
  const [loading, setLoading] = useState(false)

  const handleFileUpload = async (e) => {

  const file = e.target.files[0]

  if(!file) return

  const reader = new FileReader()

  reader.onload = async function () {

    const typedArray =
      new Uint8Array(this.result)

    const pdf =
      await pdfjsLib.getDocument(
        typedArray
      ).promise

    let extractedText = ""

    for(let i = 1; i <= pdf.numPages; i++) {

      const page = await pdf.getPage(i)

      const textContent =
        await page.getTextContent()

      const textItems =
        textContent.items
          .map((item) => item.str)
          .join(" ")

      extractedText += textItems + " "
    }

    setResumeText(extractedText)

  }

  reader.readAsArrayBuffer(file)
}

  const handleAnalyzeResume = async () => {

  if(resumeText.trim() === "") {
    alert("Please paste resume content")
    return
  }

  setLoading(true)

  const result =
    await analyzeResume(resumeText)

  setFeedback(result)

  setLoading(false)
}
  return (
    <div>

      <h1 className="text-4xl font-bold text-white mb-8">
        AI Resume Analyzer 📄
      </h1>

      <div className="bg-slate-900 p-8 rounded-2xl">

        <label className="block text-slate-300 mb-3">
          Paste Resume Content
        </label>

                <input
        type="file"
        accept=".pdf"
        onChange={handleFileUpload}
        className="mb-6 text-slate-300"
        />

        <textarea
          value={resumeText}
          onChange={(e) =>
            setResumeText(e.target.value)
          }
          placeholder="Paste your resume here..."
          className="w-full h-80 bg-slate-800 text-white p-4 rounded-xl outline-none"
        />

<button
  onClick={handleAnalyzeResume}
  className="mt-6 bg-indigo-500 hover:bg-indigo-600 transition-all duration-300 text-white px-8 py-3 rounded-xl"
>
  {loading
    ? "Analyzing..."
    : "Analyze Resume"}
</button>
{feedback && (

  <div className="mt-8 bg-slate-800 p-6 rounded-xl">

    <h2 className="text-2xl text-white font-semibold mb-4">
      AI Resume Feedback 📄
    </h2>

    <p className="text-slate-300 whitespace-pre-wrap">
      {feedback}
    </p>

  </div>

)}

      </div>

    </div>
  )
}

export default Resume