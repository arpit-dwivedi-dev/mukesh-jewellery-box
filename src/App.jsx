import { BrowserRouter, HashRouter, Route, Routes } from 'react-router-dom'
import Layout from './components/Layout'
import { CartProvider } from './context/CartContext'
import Home from './pages/Home'
import Collection from './pages/Collection'
import Product from './pages/Product'
import BulkOrders from './pages/BulkOrders'
import About from './pages/About'
import Contact from './pages/Contact'
import NotFound from './pages/NotFound'

/* global __HASH_ROUTER__ */
// Normal builds use clean URLs (/collection). The single-file preview build uses #/collection.
const Router = __HASH_ROUTER__ ? HashRouter : BrowserRouter

export default function App() {
  return (
    <CartProvider>
      <Router basename={__HASH_ROUTER__ ? undefined : import.meta.env.BASE_URL.replace(/\/$/, '')}>
        <Routes>
          <Route element={<Layout />}>
            <Route index element={<Home />} />
            <Route path="collection" element={<Collection />} />
            <Route path="product/:id" element={<Product />} />
            <Route path="bulk-orders" element={<BulkOrders />} />
            <Route path="about" element={<About />} />
            <Route path="contact" element={<Contact />} />
            <Route path="*" element={<NotFound />} />
          </Route>
        </Routes>
      </Router>
    </CartProvider>
  )
}
