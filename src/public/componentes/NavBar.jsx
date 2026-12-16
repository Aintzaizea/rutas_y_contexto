import { useContext } from "react"
import { Link, useNavigate } from "react-router"
import { AuthContext } from "../../context/AuthContext"


export const NavBar = () => {
  const { user, isLoged, logout } = useContext(AuthContext)
  const navigate = useNavigate()

  const handleLogout = () => {
    logout()
    navigate('/login', { replace: true })
  }
  return (
    <div>
      <ul>
        <li>
          <Link to="/">Inicio</Link>
        </li>
        <li>
          <Link to="/login">Login</Link>
        </li>
        <li>
          <Link to="/productos">Productos</Link>
        </li>
        {isLoged && user?.role === "admin" && (
          <>
            <li>
              <Link to="/dashboard">Dashboard</Link>
            </li>
            <li><Link to="/perfil">Perfil</Link> </li>
          </>
        )}
      </ul>
      {isLoged && (
        <div>
          <p>Bienvenido</p>
          <div>
            <button onClick={handleLogout}>
              Logout
            </button>
          </div>
        </div>
      )}

    </div>
  )
}
