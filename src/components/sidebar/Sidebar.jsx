import { NavLink } from "react-router-dom"

import {
  FaHome,
  FaRobot,
  FaUserTie,
  FaQuestionCircle,
  FaChartBar,
  FaHistory,
  FaFileAlt,
  FaRoute
} from "react-icons/fa"

import { logoutUser }
from "../../utils/auth"

function Sidebar() {

  const linkClasses = ({ isActive }) =>
    `flex items-center gap-4 p-4 rounded-2xl font-medium transition-all duration-300
    ${
      isActive
        ? "bg-pink-500 text-white shadow-lg"
        : "text-gray-700 hover:bg-pink-50 hover:text-pink-600"
    }`

  const handleLogout = () => {

    logoutUser()

    window.location.href = "/login"

  }

  return (

    <div className="w-72 min-h-screen bg-white border-r border-pink-100 shadow-xl p-6">

      <h1 className="text-3xl font-extrabold text-pink-600 mb-10">
        PrepWise AI
      </h1>

      <ul className="space-y-3">

        <li>
          <NavLink to="/" className={linkClasses}>
            <FaHome />
            Home
          </NavLink>
        </li>

        <li>
          <NavLink to="/aichat" className={linkClasses}>
            <FaRobot />
            AI Chat
          </NavLink>
        </li>

        <li>
          <NavLink to="/mockinterview" className={linkClasses}>
            <FaUserTie />
            Mock Interview
          </NavLink>
        </li>

        <li>
          <NavLink to="/quiz" className={linkClasses}>
            <FaQuestionCircle />
            Quiz
          </NavLink>
        </li>

        <li>
          <NavLink to="/analytics" className={linkClasses}>
            <FaChartBar />
            Analytics
          </NavLink>
        </li>

        <li>
          <NavLink to="/history" className={linkClasses}>
            <FaHistory />
            History
          </NavLink>
        </li>

        <li>
          <NavLink to="/resume" className={linkClasses}>
            <FaFileAlt />
            Resume Analyzer
          </NavLink>
        </li>

        <li>
          <NavLink to="/roadmap" className={linkClasses}>
            <FaRoute />
            AI Roadmap
          </NavLink>
        </li>

      </ul>

      <button
        onClick={handleLogout}
        className="mt-10 w-full bg-pink-500 hover:bg-pink-600 transition-all duration-300 text-white py-3 rounded-2xl shadow-lg"
      >
        Logout
      </button>

    </div>

  )
}

export default Sidebar