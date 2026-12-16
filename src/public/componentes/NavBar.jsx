import { NavLink } from "react-router"


export const NavBar = () => {
  return (
    <div>

      <ul>
        <li>
         <NavLink to="/">Inicio</NavLink> 
        </li>
        <li>
         <NavLink to="/login">Login</NavLink> 
        </li>
        <li>
          <NavLink to="/productos">Productos</NavLink> 
        </li>
        <li>
          <NavLink to="/dashboard">Dashboard</NavLink> 
        </li>
        <li><NavLink to="/perfil">Perfil</NavLink> </li>
      </ul>

    </div>
  )
}
