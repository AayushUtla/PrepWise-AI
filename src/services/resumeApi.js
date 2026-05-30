import axios from "axios"

const API_KEY = import.meta.env.VITE_GROQ_API_KEY

export const analyzeResume = async (
  resumeText
) => {

  try {

    const prompt = `
      Analyze this resume professionally.

      Resume:
      ${resumeText}

      Give:
      1. Resume Strengths
      2. Weaknesses
      3. Missing Skills
      4. ATS Optimization Tips
      5. Resume Score out of 10

      Keep response professional and concise.
    `

    const response = await axios.post(
      "https://api.groq.com/openai/v1/chat/completions",
      {
        model: "llama-3.3-70b-versatile",

        messages: [
          {
            role: "user",
            content: prompt
          }
        ]
      },

      {
        headers: {
          Authorization: `Bearer ${API_KEY}`,
          "Content-Type": "application/json"
        }
      }
    )

    return response.data.choices[0].message.content

  } catch (error) {

    console.log(error.response?.data || error.message)

    return "Unable to analyze resume."
  }

}