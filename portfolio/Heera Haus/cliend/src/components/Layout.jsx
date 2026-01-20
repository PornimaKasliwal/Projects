import React from 'react'
import Header from './Header'
import Navbar from './Navbar'
import { Outlet } from 'react-router-dom'

const Layout = () => {
    return <>
        <Navbar />
        {/* <Header /> */}
        <Outlet />

    </>
}

export default Layout