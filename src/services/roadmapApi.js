import axios from "axios"

const API_KEY =
  import.meta.env.VITE_GROQ_API_KEY

export const generateRoadmap =
  async (career) => {

    try {

      const prompt = `
        Create a complete learning roadmap for becoming a ${career}.

        Include:

        1. Skills to learn
        2. Technologies
        3. Beginner to advanced roadmap
        4. Recommended projects
        5. Interview preparation tips
        6. Estimated learning timeline

        Keep response clean and well structured.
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

      return response.data.choices[0]
        .message.content

    } catch (error) {

      console.log(
        error.response?.data || error.message
      )

      return "Unable to generate roadmap."
    }

}