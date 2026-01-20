import React from 'react'
import { BrowserRouter, Route, Router } from 'react-router'
import Home from './pages/Home'
import About from './pages/About'
import Contact from './pages/Contact'

const App = () => {
  return <div>
    <BrowserRouter>
      <Router>
        <Route path='/' element={<Home></Home>}></Route>
        <Route path='/about' element={<About></About>}></Route>
        <Route path='/contact' element={<Contact></Contact>}></Route>
      </Router>

    </BrowserRouter>
  </div>
}

export default App