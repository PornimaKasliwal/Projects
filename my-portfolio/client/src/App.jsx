import React from 'react'
import MainLayout from './pages/MainLayout'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import About from './pages/About'
import Contact from './pages/Contact'
import Home from './pages/Home'
import Project from './pages/Project'
import Skills from './pages/Skills'
import { ToastContainer } from 'react-toastify'
import "./pages/App.css"

const App = () => {
  return (
    <div className="app-background">
      <div className="app-content">
        <ToastContainer />
        <BrowserRouter>
          <Routes>
            <Route path='/' element={<MainLayout />}>
              <Route index element={<Home />} />
              <Route path='/about' element={<About />} />
              <Route path='/contact' element={<Contact />} />
              <Route path='/project' element={<Project />} />
              <Route path='/skills' element={<Skills />} />
              <Route path='*' element={<h1>Page Not Found</h1>} />
            </Route>
          </Routes>
        </BrowserRouter>
      </div>
    </div>
  )
}

export default App


















