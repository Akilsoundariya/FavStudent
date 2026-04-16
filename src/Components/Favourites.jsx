import { useContext } from "react"
import { StudentContext } from "../context/StudentContext"
import { Link } from "react-router-dom"

function Favourites() {
  const { students, favourites, removeFav } = useContext(StudentContext)

  const favStudents = students.filter((s) =>
    favourites.includes(s.id)
  )

  return (
    <div className="p-4 md:p-6">
      <div className="max-w-3xl mx-auto">

        <h1 className="text-xl md:text-2xl font-bold mb-4">
          Favourite Students ❤️
        </h1>

        <Link
          to="/dashboard"
          className="inline-block mb-4 bg-blue-500 text-white px-3 py-1 rounded"
        >
          ← Dashboard
        </Link>

        {favStudents.length === 0 ? (
          <p className="text-gray-500">
            No favourite students added yet
          </p>
        ) : (
          favStudents.map((s) => (
            <div
              key={s.id}
              className="border p-3 mb-2 rounded flex flex-col md:flex-row md:justify-between md:items-center gap-2 transition hover:shadow"
            >
              <span>
                {s.name} (Roll: {s.roll})
              </span>

              <button
                onClick={() => removeFav(s.id)}
                className="w-full md:w-auto bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600"
              >
                Remove ❌
              </button>
            </div>
          ))
        )}
      </div>
    </div>
  )
}

export default Favourites