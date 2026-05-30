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
            text: "Hello 👋 Ask me anything about coding or interviews."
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

    if(input.trim() === "") return

    const userMessage = {
      type: "user",
      text: input
    }

    setMessages((prev) => [...prev, userMessage])

    setInput("")

    setLoading(true)

    const aiResponse =
      await getAIResponse(input)

    const aiMessage = {
      type: "ai",
      text: aiResponse
    }

    setMessages((prev) => [...prev, aiMessage])

    setLoading(false)
  }

  return (
    <div className="h-[85vh] flex flex-col">

      <h1 className="text-4xl font-bold text-white mb-6">
        AI Learning Assistant 🤖
      </h1>

      {/* Messages */}

      <div className="flex-1 bg-slate-900 rounded-2xl p-5 overflow-y-auto space-y-4">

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
              className={`px-5 py-3 rounded-2xl max-w-xl whitespace-pre-wrap ${
                message.type === "user"
                  ? "bg-indigo-500 text-white"
                  : "bg-slate-800 text-slate-200"
              }`}
            >
              {message.text}
            </div>

          </div>

        ))}

        {loading && (
          <p className="text-slate-400">
            AI is typing...
          </p>
        )}

      </div>

      {/* Input */}

      <div className="mt-5 flex gap-4">

        <input
          type="text"
          placeholder="Ask anything..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
          className="flex-1 bg-slate-900 text-white px-5 py-4 rounded-xl outline-none border border-slate-700 focus:border-indigo-500"
        />

        <button
          onClick={handleSend}
          className="bg-indigo-500 hover:bg-indigo-600 transition-all duration-300 text-white px-8 rounded-xl"
        >
          Send
        </button>

      </div>

    </div>
  )
}

export default AIChat