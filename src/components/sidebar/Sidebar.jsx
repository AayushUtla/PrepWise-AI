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
    `flex items-center gap-3 p-3 rounded-lg transition-all duration-300
    ${
      isActive
        ? "bg-indigo-500 text-white"
        : "text-slate-300 hover:bg-slate-800 hover:text-white"
    }`

  const handleLogout = () => {

    logoutUser()

    window.location.href = "/login"

  }

  return (

    <div className="w-64 min-h-screen bg-slate-900 border-r border-slate-800 p-5">

      <h1 className="text-3xl font-bold text-indigo-500 mb-10">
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
        className="mt-10 w-full bg-red-500 hover:bg-red-600 transition-all duration-300 text-white py-3 rounded-xl"
      >
        Logout
      </button>

    </div>

  )
}

export default Sidebar