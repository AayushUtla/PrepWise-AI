import Navbar from "../../components/navbar/Navbar"
import Sidebar from "../../components/sidebar/Sidebar"
import { Outlet } from "react-router-dom"

function Dashboard() {
  return (
    <div className="flex bg-slate-950 min-h-screen">

      <Sidebar />

      <div className="flex-1">

        <Navbar />

        <div className="p-6">
          <Outlet />
        </div>

      </div>

    </div>
  )
}

export default Dashboard