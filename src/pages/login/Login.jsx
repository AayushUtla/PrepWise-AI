import { useState } from "react"

import { useNavigate } from "react-router-dom"

import { loginUser } from "../../utils/auth"

function Login() {

  const [email, setEmail] = useState("")

  const [password, setPassword] = useState("")

  const navigate = useNavigate()

  const handleLogin = (e) => {

    e.preventDefault()

    if (!email || !password) {

      alert("Please fill all fields")

      return

    }

    const result =
      loginUser(email, password)

    if (result.success) {

      alert("Login Successful")

      navigate("/")

    } else {

      alert(result.message)

    }

  }

  return (

    <div className="flex justify-center items-center min-h-screen bg-gradient-to-br from-pink-100 via-white to-purple-100">

      <div className="bg-white shadow-2xl p-10 rounded-3xl w-[420px] border border-pink-100">

        <h1 className="text-4xl text-pink-600 font-bold mb-2 text-center">
          PrepWise AI
        </h1>

        <p className="text-gray-500 text-center mb-8">
          Sign in to continue your learning journey
        </p>

        <input
          type="email"
          placeholder="Enter Email"
          value={email}
          onChange={(e) =>
            setEmail(e.target.value)
          }
          className="w-full p-4 rounded-xl mb-4 bg-pink-50 border border-pink-200 text-gray-800 outline-none focus:border-pink-400"
        />

        <input
          type="password"
          placeholder="Enter Password"
          value={password}
          onChange={(e) =>
            setPassword(e.target.value)
          }
          className="w-full p-4 rounded-xl mb-6 bg-pink-50 border border-pink-200 text-gray-800 outline-none focus:border-pink-400"
        />

        <button
          onClick={handleLogin}
          className="w-full bg-pink-500 hover:bg-pink-600 transition-all duration-300 text-white py-3 rounded-xl shadow-lg"
        >
          Login
        </button>

        <p className="text-gray-500 text-center mt-5">
          Don't have an account?{" "}
          <span
            onClick={() => navigate("/signup")}
            className="text-pink-500 cursor-pointer font-medium hover:text-pink-600"
          >
            Create a new account
          </span>
        </p>

      </div>

    </div>

  )

}

export default Login