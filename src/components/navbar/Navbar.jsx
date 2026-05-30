function Navbar() {
  return (
    <div className="h-16 bg-slate-900 border-b border-slate-800 flex items-center justify-between px-6">

      <div>
        <h1 className="text-xl font-semibold text-white">
          AI Learning Platform
        </h1>
      </div>

      <div className="flex items-center gap-4">

        <button className="bg-indigo-500 hover:bg-indigo-600 transition-all duration-300 text-white px-4 py-2 rounded-lg">
          Upgrade
        </button>

        <div className="w-10 h-10 rounded-full bg-indigo-500 flex items-center justify-center text-white font-bold">
          A
        </div>

      </div>

    </div>
  )
}

export default Navbar