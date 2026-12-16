import { Outlet } from "react-router"
import { NavBar } from "../componentes/NavBar"


export const PublicLayout = () => {
  return (
    <>
      <header>
        <div>
          
          
        </div>
      </header>

      <main>
        <Outlet/> {/* aquí importamos Outlet, que es el que tenemos en ProductsPage */}
      </main>

      <footer>
        FOOTER
      </footer>


    </>



  )
}
