import { useContext } from "react"
import { AuthContext } from "../context/AuthContext"
import { Outlet } from "react-router"
import { Navigate } from "react-router"

export const PublicRoutes = () => {

    const { isLoged } = useContext(AuthContext)
    return !isLoged ? <Outlet /> : <Navigate replace to="/dashboard" />
  
}
