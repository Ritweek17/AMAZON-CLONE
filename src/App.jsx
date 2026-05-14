import { Routes, Route } from 'react-router-dom'

import Home from './pages/Home'
import Cart from './pages/Cart'
import ProductDetails from './pages/ProductDetails'

import Deals from './pages/Deals'
import Category from './pages/Category'
import Prime from './pages/Prime'
import Orders from './pages/Orders'
import Login from './pages/Login'
import Checkout from './pages/Checkout'
import Success from './pages/Success'
import Support from './pages/Support'

function App() {
  return (
    <Routes>

      <Route path='/' element={<Home />} />

      <Route path='/cart' element={<Cart />} />

      <Route path='/product/:id' element={<ProductDetails />} />

      <Route path='/deals' element={<Deals />} />

      <Route path='/category/:name' element={<Category />} />

      <Route path='/prime' element={<Prime />} />

      <Route path='/orders' element={<Orders />} />

      <Route path='/login' element={<Login />} />

      <Route path='/support' element={<Support />} />

      <Route path='/checkout' element={<Checkout />} />

      <Route path='/success' element={<Success />} />

    </Routes>
  )
}

export default App