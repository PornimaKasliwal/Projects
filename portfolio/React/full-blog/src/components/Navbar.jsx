import React from 'react'
import { Link } from 'react-router-dom'

const Navbar = () => {
    return <>
        <nav class="navbar navbar-expand-lg bg-primary">
            <div class="container-fluid">
                <Link to="/" class="navbar-brand">Navbar</Link>
                <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNavAltMarkup">
                    <span class="navbar-toggler-icon"></span>
                </button>
                <div class="collapse navbar-collapse" id="navbarNavAltMarkup">
                    <div class="navbar-nav">
                        <Link to="/" class="nav-link active">Home</Link>
                        <Link to="/blog" class="nav-link">Blog</Link>
                        <Link to="/login" class="nav-link">Login</Link>
                        <Link to="/register" class="nav-link">Register</Link>
                    </div>
                </div>
            </div>
        </nav>
    </>
}

export default Navbar