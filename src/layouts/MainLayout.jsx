import Sidebar from "../components/sidebar/Sidebar"

function MainLayout({ children }) {

  return (

    <div className="flex min-h-screen bg-gradient-to-br from-pink-50 via-white to-purple-50">

      <Sidebar />

      <div className="flex-1 p-6 overflow-y-auto">

        {children}

      </div>

    </div>

  )
}

export default MainLayout