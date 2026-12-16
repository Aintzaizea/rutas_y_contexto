import { useContext } from "react"
import { AuthContext } from "../../context/AuthContext"


export const LoginPage = () => {
  const { user, isLoged, login, logout } = useContext(AuthContext)

  return (
    <div>
      <h2> Página de LOGIN </h2>
      <p>Estado de conexión: {isLoged ? "Conectado" : "No estás conectado"}</p>
      {JSON.stringify(user)}
      <button onClick={() => login(user)}>
        Inicio de sesión
      </button>

      <button onClick={logout}>
        Cierre de sesión
      </button>
    </div>
  );
};