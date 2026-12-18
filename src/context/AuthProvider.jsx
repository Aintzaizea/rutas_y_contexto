import { useState } from "react"
import { AuthContext } from "./AuthContext"
import { Navigate, replace } from "react-router";

export const AuthProvider = ({children}) => {
    const [user, setUser] = useState();
    const [isLoged, setIsLoged] = useState(false);

    const login = () => {
        setUser({
            nombre: "Aintzane",
            role: "admin",
           })
        setIsLoged(true);
    }
    
    const logout = () => {
        setUser()
        setIsLoged(false)
        localStorage.removeItem("user")
        Navigate("/", {replace: true})
    }

  return (
    <AuthContext.Provider value = {{user, isLoged, login, logout}}>
        {children}
    </AuthContext.Provider>
  )
}
