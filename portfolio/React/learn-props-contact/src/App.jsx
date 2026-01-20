import React from 'react'
import Home from './pages/Home'
import About from './About'
import { BrowserRouter, Link, Route, Routes } from 'react-router-dom'
import Test from './pages/Test'

const App = () => {
  return <>
    <BrowserRouter>
      <Link to="/">home</Link>
      <Link to="/about">about</Link>
      <Link to="/test">test</Link>
      <Routes>
        <Route path='/' element={< Home />}></Route>
        <Route path='/about' element={< About />}></Route>
        <Route path='/test' element={< Test />}></Route>
        <Route path='*' element={<h1>Page not found</h1>}></Route>
      </Routes>
    </BrowserRouter>
  </>
}

export default App