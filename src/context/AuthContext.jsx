import { createContext, useState, useEffect } from "react"

export const AuthContext = createContext()

export function AuthProvider({ children }) {
  const [users, setUsers] = useState(
    JSON.parse(localStorage.getItem("users")) || []
  )

  const [currentUser, setCurrentUser] = useState(
    JSON.parse(localStorage.getItem("currentUser")) || null
  )

  // Signup
  const signup = (user) => {
    const updatedUsers = [...users, user]
    setUsers(updatedUsers)
    setCurrentUser(user)

    localStorage.setItem("users", JSON.stringify(updatedUsers))
    localStorage.setItem("currentUser", JSON.stringify(user))
  }

  // Login
  const login = (email, password) => {
    const user = users.find(
      (u) => u.email === email && u.password === password
    )

    if (user) {
      setCurrentUser(user)
      localStorage.setItem("currentUser", JSON.stringify(user))
    } else {
      alert("Invalid email or password")
    }
  }

  // Logout
  const logout = () => {
    setCurrentUser(null)
    localStorage.removeItem("currentUser")
  }

  return (
    <AuthContext.Provider value={{ users, currentUser, signup, login, logout }}>
      {children}
    </AuthContext.Provider>
  )
}