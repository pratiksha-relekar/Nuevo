import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Home from './pages/Home'
import About from './pages/About'
import Contact from './pages/Contact'
import Verification from './pages/Verification'
import Dashboard from './pages/Dashboard'
import RentProducts from './pages/RentProducts'
import Corporate from './pages/Corporate'
import Locations from './pages/Locations'
import Pricing from './pages/Pricing'
import Support from './pages/Support'
import ProductDetail from './pages/ProductDetail'
import Login from './pages/Login'
import TrackOrder from './pages/TrackOrder'
import Wishlist from './pages/Wishlist'

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/verification" element={<Verification />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/rent-products" element={<RentProducts />} />
        <Route path="/corporate" element={<Corporate />} />
        <Route path="/locations" element={<Locations />} />
        <Route path="/pricing" element={<Pricing />} />
        <Route path="/support" element={<Support />} />
        <Route path="/login" element={<Login />} />
        <Route path="/track-order" element={<TrackOrder />} />
        <Route path="/wishlist" element={<Wishlist />} />
        <Route path="/product/:id" element={<ProductDetail />} />
      </Routes>
    </BrowserRouter>
  )
}
