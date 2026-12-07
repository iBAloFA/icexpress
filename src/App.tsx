import { Link, Navigate, Route, Routes } from 'react-router-dom'
import Layout from './components/Layout'
import Admin from './pages/Admin'
import ColdRoom from './pages/ColdRoom'
import Contact from './pages/Contact'
import Delivery from './pages/Delivery'
import Home from './pages/Home'
import Parts from './pages/Parts'
import ProductPage from './pages/ProductPage'
import Services from './pages/Services'
import VehiclePage from './pages/VehiclePage'
import Vehicles from './pages/Vehicles'

function NotFound() {
  return (
    <section className="section container empty-page">
      <p className="eyebrow">
        <span className="eyebrow__dot" aria-hidden="true" />
        404
      </p>
      <h1>That page is not on the shelf.</h1>
      <p>The link may be old. The parts catalogue, vehicles, workshop, cold room and delivery pages are all one click away.</p>
      <div className="empty-page__ctas">
        <Link to="/" className="btn btn--primary">
          Back home
        </Link>
        <Link to="/parts" className="btn btn--ghost">
          Browse parts
        </Link>
      </div>
    </section>
  )
}

export default function App() {
  return (
    <Routes>
      <Route path="/admin" element={<Admin />} />
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="/parts" element={<Parts />} />
        <Route path="/parts/:id" element={<ProductPage />} />
        <Route path="/services" element={<Services />} />
        <Route path="/vehicles" element={<Vehicles />} />
        <Route path="/vehicles/:id" element={<VehiclePage />} />
        <Route path="/cold-room" element={<ColdRoom />} />
        <Route path="/delivery" element={<Delivery />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/pantry" element={<Navigate to="/parts" replace />} />
        <Route path="/rentals" element={<Navigate to="/cold-room#rentals" replace />} />
        <Route path="/ice" element={<Navigate to="/cold-room" replace />} />
        <Route path="/shipping" element={<Navigate to="/delivery" replace />} />
        <Route path="/faq" element={<Navigate to="/delivery#faq" replace />} />
        <Route path="/about" element={<Navigate to="/contact#about" replace />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  )
}
