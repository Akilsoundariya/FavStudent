import { useContext } from "react"
import { AuthContext } from "../context/AuthContext"
import { Navigate, Outlet, useLocation } from "react-router-dom"

function Layout() {
  const { currentUser } = useContext(AuthContext)
  const location = useLocation()

  if (!currentUser) {
    return <Navigate to="/" state={{ from: location }} />
  }

  return <Outlet />
}

export default Layout