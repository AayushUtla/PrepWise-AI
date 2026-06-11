import { useState } from "react"

import * as pdfjsLib from "pdfjs-dist"

import pdfWorker from "pdfjs-dist/build/pdf.worker?url"

import { analyzeResume }
from "../../services/resumeApi"

pdfjsLib.GlobalWorkerOptions.workerSrc =
  pdfWorker

function Resume() {

  const [resumeText, setResumeText] =
    useState("")

  const [feedback, setFeedback] =
    useState("")

  const [loading, setLoading] =
    useState(false)

  const handleFileUpload = async (e) => {

    const file = e.target.files[0]

    if (!file) return

    const reader = new FileReader()

    reader.onload = async function () {

      const typedArray =
        new Uint8Array(this.result)

      const pdf =
        await pdfjsLib.getDocument(
          typedArray
        ).promise

      let extractedText = ""

      for (
        let i = 1;
        i <= pdf.numPages;
        i++
      ) {

        const page =
          await pdf.getPage(i)

        const textContent =
          await page.getTextContent()

        const textItems =
          textContent.items
            .map((item) => item.str)
            .join(" ")

        extractedText +=
          textItems + " "

      }

      setResumeText(extractedText)

    }

    reader.readAsArrayBuffer(file)

  }

  const handleAnalyzeResume =
    async () => {

      if (
        resumeText.trim() === ""
      ) {

        alert(
          "Please upload or paste your resume"
        )

        return

      }

      setLoading(true)

      const result =
        await analyzeResume(
          resumeText
        )

      setFeedback(result)

      const resumeHistory =
        JSON.parse(
          localStorage.getItem(
            "resumeHistory"
          )
        ) || []

      resumeHistory.push({

        date:
          new Date().toLocaleString(),

        feedback: result

      })

      localStorage.setItem(

        "resumeHistory",

        JSON.stringify(
          resumeHistory
        )

      )

      setLoading(false)

    }

  return (

    <div>

      <h1 className="text-4xl font-bold text-gray-800 mb-8">
        AI Resume Analyzer 📄
      </h1>

      <div className="bg-white border border-pink-100 shadow-xl p-8 rounded-3xl">

        <div className="mb-6">

          <label className="block text-pink-600 font-semibold mb-3">

            Upload Resume (PDF)

          </label>

          <input
            type="file"
            accept=".pdf"
            onChange={handleFileUpload}
            className="w-full border border-pink-200 rounded-xl p-3 text-gray-600 bg-pink-50"
          />

        </div>

        <div>

          <label className="block text-pink-600 font-semibold mb-3">

            Resume Content

          </label>

          <textarea
            value={resumeText}
            onChange={(e) =>
              setResumeText(
                e.target.value
              )
            }
            placeholder="Paste your resume here..."
            className="w-full h-80 bg-pink-50 border border-pink-200 text-gray-700 p-4 rounded-2xl outline-none focus:border-pink-500"
          />

        </div>

        <button
          onClick={
            handleAnalyzeResume
          }
          className="mt-6 bg-gradient-to-r from-pink-500 to-purple-500 hover:scale-105 transition-all duration-300 text-white px-8 py-3 rounded-2xl shadow-lg"
        >

          {loading
            ? "Analyzing..."
            : "Analyze Resume"}

        </button>

        {feedback && (

          <div className="mt-8 bg-gradient-to-r from-pink-50 to-purple-50 border border-pink-200 p-6 rounded-3xl">

            <h2 className="text-2xl text-pink-600 font-bold mb-4">

              ATS Feedback Report 📊

            </h2>

            <div className="text-gray-700 whitespace-pre-wrap leading-7">

              {feedback}

            </div>

          </div>

        )}

      </div>

    </div>

  )

}

export default Resume