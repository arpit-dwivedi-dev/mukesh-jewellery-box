import { Route, Routes, useParams } from 'react-router-dom'
import Layout from './components/Layout'
import { CartProvider } from './context/CartContext'
import Home from './pages/Home'
import Collection from './pages/Collection'
import Product from './pages/Product'
import BulkOrders from './pages/BulkOrders'
import About from './pages/About'
import Contact from './pages/Contact'
import LocalShop from './pages/LocalShop'
import NotFound from './pages/NotFound'
import { getCategoryBySlug } from './data/products'
import { LOCAL_PATH } from './seo/meta'

// Top-level keyword URLs like /bridal-bangle-boxes are category landing pages.
function CategoryOrNotFound() {
  const { slug } = useParams()
  const cat = getCategoryBySlug(slug)
  return cat ? <Collection categoryId={cat.id} /> : <NotFound />
}

// Router-free app shell: main.jsx wraps it in a browser router, entry-server.jsx in a static one.
export default function App() {
  return (
    <CartProvider>
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="collection" element={<Collection />} />
          <Route path="product/:id" element={<Product />} />
          <Route path="bulk-orders" element={<BulkOrders />} />
          <Route path={LOCAL_PATH.slice(1)} element={<LocalShop />} />
          <Route path="about" element={<About />} />
          <Route path="contact" element={<Contact />} />
          <Route path=":slug" element={<CategoryOrNotFound />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </CartProvider>
  )
}
