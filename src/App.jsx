
import { Navigate, Route, Routes } from 'react-router'
import { PublicLayout } from "./public/layouts/PublicLayout"
import './App.css'
import { HomePage } from './public/pages/HomePage'
import { LoginPage } from './Autenticacion/pages/LoginPage'
import { ProductsPage } from './public/pages/ProductsPage'
import { FeaturePage } from './public/pages/FeaturePage'
import { OffersPage } from './public/pages/OffersPage'

function App() {

  return (
    <>
      <Routes>
        {/* AQUI VAN LAS RUTAS PÚBLICAS */}
        <Route element={<PublicLayout />}>
          <Route path="/" element={<HomePage />} /> {/* inicio */}
          <Route path="/index" element={<Navigate to='/' />} /> {/* nos redirige a inicio  */}
          <Route path="/login" element={<LoginPage />} /> {/* login */}
          <Route path="/productos" element={<ProductsPage />}>
            {/* Ruta index: contenido por defecto al entrar exactamente a /products */}
            <Route index element={<FeaturePage />} /> {/* cuando entramos en /productos nos lleva directamente aquí*/}
            <Route path="tendencias" element={<FeaturePage />} /> {/* tendencias y ofertas son hijas de ProductsPage */}
            <Route path="ofertas" element={<OffersPage />} />

          </Route>
          <Route path='*' element={<Navigate to='/' />} /> {/* esto es cuando escribes una dirección mal, pues te manda al index directo */}

        {/* AQUÍ TENDRÍAMOS QUE METER LAS RUTAS PRIVADAS */}

        </Route>
      </Routes>
    </>
  )
}

export default App
