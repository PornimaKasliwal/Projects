import React, { createContext, useState } from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Login from './pages/Login'
import Home from './pages/Home'
import Regester from './pages/Regester'
import Todo from './pages/Todo'
import Navbar from './component/Navbar'


export const AuthContext = createContext()
const App = () => {
  const [allTodo, setAllTodo] = useState([])
  const [loggedIn, setLoggedIn] = useState()
  return <AuthContext.Provider value={{ loggedIn, setLoggedIn, allTodo, setAllTodo }}>
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/login' element={<Login />} />
        <Route path='/register' element={<Regester />} />
        <Route path='/todo' element={<Todo />} />
        <Route path='*' element={<h1>Page Not Found</h1>} />
      </Routes>
    </BrowserRouter>
  </AuthContext.Provider>
}

export default App