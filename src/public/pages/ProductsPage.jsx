import { Outlet } from "react-router"
import { useFetch } from "../../common/hooks/useFetch"
import { useEffect } from "react"

export const ProductsPage = () => {
  const { get, data, isError, isLoading } = useFetch()
  const products = Array.isArray(data) ? data : data?.producto ?? []

  useEffect(() => {
    get()
  
  }, [])
  
  
  return (
    <div>
      <h1>PRODUCTOS</h1>
      <div>
        {isLoading && <p>Cargando productos...</p>}
        
        {isError && <p role="alert">No se han cargado los productos</p>}
        
        
        {(!isLoading && !isError && products.length === 0) && (
          <p>No hay ningún producto.</p>
        )}
        {!isLoading && !isError && products.length > 0 && (
          <ul>
            {products.map((product) => (
              <li>
                <h2>{product.nombre}</h2>
                <p>{product.descripcion}</p>

              </li>
            ))}
          </ul>
        )}
        <Outlet />
      </div>
    </div>
  )
}
