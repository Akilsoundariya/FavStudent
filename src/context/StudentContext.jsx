import { createContext, useState } from "react"

export const StudentContext = createContext()

export function StudentProvider({ children }) {
  const [students, setStudents] = useState([
    { id: 1, name: "Akil", roll: 101 },
    { id: 2, name: "Ramesh", roll: 102 },
    { id: 3, name: "Sendhan", roll: 103 }
  ])

  const [favourites, setFavourites] = useState([])

  const addToFav = (id) => {
    if (!favourites.includes(id)) {
      setFavourites([...favourites, id])
    }
  }

  const removeFav = (id) => {
    setFavourites(favourites.filter(f => f !== id))
  }

  return (
    <StudentContext.Provider value={{ students, favourites, addToFav, removeFav }}>
      {children}
    </StudentContext.Provider>
  )
}