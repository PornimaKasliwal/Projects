import React from 'react'
import { Link } from 'react-router-dom'

const Navbar = () => {
    return <div>


        <nav class="navbar navbar-expand-lg bg-dark navbar-dark">
            <div class="container-fluid">
                <a class="navbar-brand" href="#">Navbar</a>
                <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNavAltMarkup">
                    <span class="navbar-toggler-icon"></span>
                </button>
                <div class="collapse navbar-collapse" id="navbarNavAltMarkup">
                    <div class="navbar-nav">
                        <Link to="/" className='nav-link' >Home</Link>
                        <Link to="/about" className='nav-link' >About</Link>
                        <Link to="/contact" className='nav-link' >Contact</Link>
                    </div>
                </div>
            </div>
        </nav>
    </div>
}

export default Navbar