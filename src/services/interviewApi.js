import axios from "axios"

const API_KEY = import.meta.env.VITE_GROQ_API_KEY

export const generateInterviewQuestion = async (
  role,
  difficulty
) => {

  try {

    const prompt = `
      Ask one ${difficulty} level interview question
      for a ${role}.
      Only give the question.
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

    return "Unable to generate question."
  }

}
export const evaluateAnswer = async (
  question,
  answer
) => {

  try {

    const prompt = `
      Interview Question:
      ${question}

      Candidate Answer:
      ${answer}

      Evaluate this answer like a real interviewer.

      Give:
      1. Strengths
      2. Weaknesses
      3. Improvement Tips
      4. Score out of 10

      Keep response short and professional.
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

    return "Unable to evaluate answer."
  }

}