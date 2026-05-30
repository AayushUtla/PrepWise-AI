import { useState } from "react"

import { useNavigate } from "react-router-dom"

import { loginUser } from "../../utils/auth"

function Login() {

  const [email, setEmail] = useState("")

  const [password, setPassword] = useState("")

  const navigate = useNavigate()

  const handleLogin = (e) => {

    e.preventDefault()

    if(!email || !password) {

      alert("Please fill all fields")

      return
    }

    const result =
      loginUser(email, password)

    if(result.success) {

      alert("Login Successful")

      navigate("/")

    } else {

      alert(result.message)

    }

  }

  return (

    <div className="flex justify-center items-center min-h-screen bg-slate-950">

      <div className="bg-slate-900 p-8 rounded-2xl w-[400px]">

        <h1 className="text-3xl text-white font-bold mb-6 text-center">
          Login
        </h1>

        <input
          type="email"
          placeholder="Enter Email"
          value={email}
          onChange={(e) =>
            setEmail(e.target.value)
          }
          className="w-full p-4 rounded-xl mb-4 bg-slate-800 text-white outline-none"
        />

        <input
          type="password"
          placeholder="Enter Password"
          value={password}
          onChange={(e) =>
            setPassword(e.target.value)
          }
          className="w-full p-4 rounded-xl mb-4 bg-slate-800 text-white outline-none"
        />

        <button
          onClick={handleLogin}
          className="w-full bg-indigo-500 hover:bg-indigo-600 transition-all duration-300 text-white py-3 rounded-xl"
        >
          Login
        </button>

      </div>

    </div>

  )
}

export default Login