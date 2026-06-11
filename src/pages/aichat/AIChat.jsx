import { useEffect, useState } from "react"
import { getAIResponse } from "../../services/groqApi"

function AIChat() {

  const [messages, setMessages] = useState(() => {

    const savedMessages =
      localStorage.getItem("chatMessages")

    return savedMessages
      ? JSON.parse(savedMessages)
      : [
          {
            type: "ai",
            text: "Hi 👋 I'm PrepWise AI. Ask me about coding, interviews, projects, JavaScript, React, DSA, resumes or career guidance."
          }
        ]
  })

  const [input, setInput] = useState("")

  const [loading, setLoading] = useState(false)

  useEffect(() => {

    localStorage.setItem(
      "chatMessages",
      JSON.stringify(messages)
    )

  }, [messages])

  const handleSend = async () => {

    if (input.trim() === "") return

    const userMessage = {
      type: "user",
      text: input
    }

    setMessages((prev) => [
      ...prev,
      userMessage
    ])

    setInput("")

    setLoading(true)

    const aiResponse =
      await getAIResponse(input)

    const aiMessage = {
      type: "ai",
      text: aiResponse
    }

    setMessages((prev) => [
      ...prev,
      aiMessage
    ])

    setLoading(false)
  }

  return (

    <div className="h-[85vh] flex flex-col">

      {/* Heading */}

      <h1 className="text-4xl font-bold text-gray-800 mb-6">
        AI Learning Assistant 🤖
      </h1>

      {/* Chat Messages */}

      <div className="flex-1 bg-white border border-pink-100 shadow-xl rounded-3xl p-6 overflow-y-auto space-y-5">

        {messages.map((message, index) => (

          <div
            key={index}
            className={`flex ${
              message.type === "user"
                ? "justify-end"
                : "justify-start"
            }`}
          >

            <div
              className={`px-5 py-4 rounded-3xl max-w-xl whitespace-pre-wrap shadow-sm ${
                message.type === "user"
                  ? "bg-pink-500 text-white shadow-md"
                  : "bg-pink-50 border border-pink-100 text-gray-700"
              }`}
            >

              {message.type === "ai" && (

                <p className="text-pink-500 text-xs font-semibold mb-2">
                  PrepWise AI
                </p>

              )}

              {message.text}

            </div>

          </div>

        ))}

        {loading && (

          <p className="text-pink-500 font-medium animate-pulse">
            AI is typing...
          </p>

        )}

      </div>

      {/* Input Section */}

      <div className="mt-5 flex gap-4">

        <input
          type="text"
          placeholder="Ask anything..."
          value={input}
          onChange={(e) =>
            setInput(e.target.value)
          }
          onKeyDown={(e) => {

            if (e.key === "Enter") {

              handleSend()

            }

          }}
          className="flex-1 bg-white border border-pink-200 text-gray-700 px-5 py-4 rounded-2xl outline-none focus:border-pink-500 focus:ring-2 focus:ring-pink-200"
        />

        <button
          onClick={handleSend}
          className="bg-gradient-to-r from-pink-500 to-purple-500 hover:scale-105 transition-all duration-300 text-white px-8 rounded-2xl shadow-lg"
        >
          Send
        </button>

      </div>

    </div>

  )
}

export default AIChat