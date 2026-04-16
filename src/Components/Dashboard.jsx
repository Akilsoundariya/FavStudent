import { useContext } from "react"
import { AuthContext } from "../context/AuthContext"
import { StudentContext } from "../context/StudentContext"
import { Link } from "react-router-dom"

function Dashboard() {
  const { currentUser, logout } = useContext(AuthContext)
  const { students, favourites, addToFav } = useContext(StudentContext)

  return (
    <div className="p-4 md:p-6">
      <div className="max-w-3xl mx-auto">

        <h1 className="text-xl md:text-2xl font-bold mb-4">
          Welcome {currentUser?.email}
        </h1>

        <button
          onClick={logout}
          className="mb-4 bg-red-500 text-white px-4 py-2 rounded w-full md:w-auto"
        >
          Logout
        </button>

        <Link
          to="/favourites"
          className="block mb-4 text-blue-500"
        >
          Go to Favourites ❤️
        </Link>

        <h2 className="text-lg md:text-xl font-bold mb-2">
          Student List
        </h2>

        {students.map((s) => (
          <div
            key={s.id}
            className="border p-3 mb-2 rounded flex flex-col md:flex-row md:justify-between md:items-center gap-2 transition hover:shadow"
          >
            <span>
              {s.name} (Roll: {s.roll})
            </span>

            <button
              onClick={() => addToFav(s.id)}
              disabled={favourites.includes(s.id)}
              className={`w-full md:w-auto px-3 py-1 rounded text-white ${
                favourites.includes(s.id)
                  ? "bg-gray-400 cursor-not-allowed"
                  : "bg-green-500 hover:bg-green-600"
              }`}
            >
              {favourites.includes(s.id) ? "Added ❤️" : "Add ❤️"}
            </button>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Dashboard