import React from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Cart from './pages/Cart'
import Product from './pages/Product'
import ProductDetails from './pages/ProductDetails'

import Home from './pages/Home/Home'
import Layout from './components/Layout'
const App = () => {
  return <>
    <BrowserRouter>
      <Routes>
        <Route path='/' element={<Layout />} >
          <Route index element={<Home />} />
          <Route path='/cart' element={<Cart />} />
          <Route path='/product' element={<Product />} />
          <Route path='/product-derails' element={<ProductDetails />} />
          <Route path='*' element={<h1>Page Not Found</h1>} />
        </ Route>
      </Routes>
    </BrowserRouter>

  </>
}

export default App