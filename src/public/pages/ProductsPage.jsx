import { Outlet } from "react-router"


export const ProductsPage = () => {
  return (
    <div>
      <h1>
        Esta es la página principal de productos
      </h1>
      <div>
        <Outlet />
      </div> {/* para meter las dos subrutas de ofertas y tendencias  */}
    </div>
  )
}
