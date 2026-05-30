import axios from "axios"

const API_KEY = import.meta.env.VITE_GROQ_API_KEY

export const getAIResponse = async (prompt) => {

  try {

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

    return "Something went wrong."
  }

}