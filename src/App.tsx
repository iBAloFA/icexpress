import { Link, Navigate, Route, Routes } from 'react-router-dom'
import Layout from './components/Layout'
import Admin from './pages/Admin'
import ColdRoom from './pages/ColdRoom'
import Contact from './pages/Contact'
import Delivery from './pages/Delivery'
import Home from './pages/Home'

function NotFound() {
  return (
    <section className="section container empty-page">
      <p className="eyebrow">
        <span className="eyebrow__dot" aria-hidden="true" />
        404
      </p>
      <h1>That page has melted away.</h1>
      <p>The link may be old. The cold room, machine rentals, delivery and contact pages are all one click away.</p>
      <div className="empty-page__ctas">
        <Link to="/" className="btn btn--primary">
          Back home
        </Link>
        <Link to="/cold-room" className="btn btn--ghost">
          Order ice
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
        <Route path="/cold-room" element={<ColdRoom />} />
        <Route path="/delivery" element={<Delivery />} />
        <Route path="/contact" element={<Contact />} />
        {/* Old links from the combined parts/workshop/ice site */}
        <Route path="/parts" element={<Navigate to="/" replace />} />
        <Route path="/parts/:id" element={<Navigate to="/" replace />} />
        <Route path="/vehicles" element={<Navigate to="/" replace />} />
        <Route path="/vehicles/:id" element={<Navigate to="/" replace />} />
        <Route path="/services" element={<Navigate to="/" replace />} />
        <Route path="/pantry" element={<Navigate to="/" replace />} />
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
