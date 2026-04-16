import { Routes, Route } from "react-router-dom"
import Login from "./Components/Login"
import Signup from "./Components/Signup"
import Dashboard from "./Components/Dashboard"
import Layout from "./Components/Layout"
import Favourites from "./Components/Favourites"


function App() {
  return (
    <Routes>
      <Route path="/" element={<Login />} />
      <Route path="/signup" element={<Signup />} />

      {/* Protected routes */}
      <Route element={<Layout />}>
        <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/favourites" element={<Favourites />} />
      </Route>
    </Routes>
  )
}

export default App