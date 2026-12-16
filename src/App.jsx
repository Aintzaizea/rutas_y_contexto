import { Navigate, Route, Routes } from 'react-router'
import { PublicLayout } from "./public/layouts/PublicLayout"
import './App.css'
import { HomePage } from './public/pages/HomePage'
import { LoginPage } from './Autenticacion/pages/LoginPage'
import { ProductsPage } from './public/pages/ProductsPage'
import { FeaturePage } from './public/pages/FeaturePage'
import { OffersPage } from './public/pages/OffersPage'
import { DashboardPage } from './private/admin/pages/DashboardPage'
import { ProfilePage } from './private/admin/pages/ProfilePage'
import { NavBar } from './public/componentes/NavBar'
// import { AdminLayout } from './private/admin/layouts/AdminLayout'
import { AuthProvider } from './context/AuthProvider'
import { PrivateRoutes } from './routes/PrivateRoutes'
import { PublicRoutes } from './routes/PublicRoutes'

function App() {

  return (
    <AuthProvider>

      <div className='rutasContainer'>

        <NavBar />

        <Routes>
          {/* AQUI VAN LAS RUTAS PÚBLICAS */}
          <Route element={<PublicLayout />}>
            <Route path="/" element={<HomePage />} /> {/* inicio */}
            <Route path="/index" element={<Navigate to='/' />} /> {/* nos redirige a inicio  */}
            <Route path="/productos" element={<ProductsPage />}>

              <Route path="tendencias" element={<FeaturePage />} /> {/* tendencias y ofertas son hijas de ProductsPage */}
              <Route path="ofertas" element={<OffersPage />} />

            </Route>
            <Route element={<PublicRoutes />}>
              <Route path='login' element={<LoginPage />} />
            </Route>
          </Route>

          {/* AQUÍ TENDRÍAMOS QUE METER LAS RUTAS PRIVADAS */}

          <Route element={<PrivateRoutes requiredRole={"admin"} />}>
            <Route path='/dashboard' element={<DashboardPage />} />
            <Route path='/perfil' element={<ProfilePage />} />
          </Route>
          <Route path='*' element={<Navigate to='/' />} /> {/* esto es cuando escribes una dirección mal, pues te manda al index directo */}

        </Routes>

      </div>

    </AuthProvider>

  )
}


export default App