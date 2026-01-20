import React, { useState } from 'react'
import About from './pages/About'
import { BrowserRouter, Outlet, Route, Routes } from 'react-router-dom'
import Register from './pages/Register'
import Login from './pages/Login'
import PublicNavbar from './components/PublicNavbar'
import Home from './pages/Home'
import Dashboard from './pages/Dashboard'
import AdmineNavbar from './components/AdmineNavbar'

const App = () => {
  const [loggedIn, setLoggedIn] = useState()
  const user = "john"
  return <>
    <BrowserRouter>
      <Routes>
        <Route>
          <Route path='/' element={<><PublicNavbar /><Outlet /> </>} >
            <Route path='/' element={<Home />} />
            <Route path='about' element={<About loggedIn={loggedIn} />} />
            <Route path='register' element={<Register />} />
            <Route path='login' element={<Login setLoggedIn={setLoggedIn} />} />
          </Route>
          <Route path='/admin' element={<> <AdmineNavbar loggedIn={loggedIn} data={user} /> <Outlet /> </>}>
            <Route index element={< Dashboard />}></Route>
          </Route>
          <Route path='*' element={<h1>Page Not Found</h1>} />
        </Route>
      </Routes>
    </BrowserRouter>
  </>
}

export default App
