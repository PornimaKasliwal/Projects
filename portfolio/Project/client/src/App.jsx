import React from 'react'
import { BrowserRouter, Routes, Route } from "react-router-dom"
import Home from './pages/Home'
import Register from './pages/Register'
import Login from './pages/Login'


import Layout from './components/Layout'
import Navbar from './components/Navbar'
import Footer from './components/Footer'


const App = () => {
  return <>
    <Routes>

      <Route path='/' element={<Home />} />

      <Route path='/register' element={<Register />} />
      <Route path='/login' element={<Login />} />
      <Route path='*' element={<h1>Page Not Found</h1>} />
    </Routes >
  </>
}

export default App