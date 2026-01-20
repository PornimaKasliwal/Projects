
import React from 'react'
import Todo from './pages/Todo'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Navbar from './components/Navbar'
import Homee from './pages/Homee'

const App = () => {
  return (
    <BrowserRouter >
      <Navbar></Navbar>
      <Routes>
        <Route path='/' element={<Homee />} />
        <Route path='/todo' element={<Todo />} />
        <Route path='*' element={<h1>Page Not Found</h1>} />
      </Routes>
    </BrowserRouter>
  )
}

export default App