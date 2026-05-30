import axios from "axios"


const API_KEY = import.meta.env.VITE_GROQ_API_KEY

export const generateQuiz = async (topic) => {

  try {

    const prompt = `
      Generate 5 multiple choice questions about ${topic}.

      Return ONLY valid JSON array format like this:

      [
        {
          "question": "What is React?",
          "options": [
            "Library",
            "Database",
            "Server",
            "Browser"
          ],
          "answer": "Library"
        }
      ]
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

    return JSON.parse(
      response.data.choices[0].message.content
    )

  } catch (error) {

    console.log(error.response?.data || error.message)

    return []
  }

}