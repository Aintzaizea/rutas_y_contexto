import { useState } from "react"
import { AuthContext } from "./AuthContext"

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
    }

  return (
    <AuthContext.Provider value = {{user, isLoged, login, logout}}>
        {children}
    </AuthContext.Provider>
  )
}
