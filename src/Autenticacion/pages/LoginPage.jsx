import { useContext } from "react"
import { AuthContext } from "../../context/AuthContext"
import { replace, useNavigate } from "react-router";


export const LoginPage = () => {
  const { login, isLoged, user, logout } = useContext(AuthContext)
  const navigate = useNavigate()

  const handleLogin = () => {
    login(user)
    navigate("/dashboard", {replace: true})
  }

  return (
    <div>
      <h2> Página de LOGIN </h2>
      {/* <p>Estado de conexión: {isLoged ? "Conectado" : "No estás conectado"}</p> */}
      {JSON.stringify(user)}
      <button onClick={handleLogin}>
        Inicio de sesión
      </button>

      {/* <button onClick={logout}>
        Cierre de sesión
      </button> */}
    </div>
  );
};