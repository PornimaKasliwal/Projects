import React from 'react'
import { Link } from 'react-router-dom'
import "bootstrap-icons/font/bootstrap-icons.css"

const Navbar = () => {
    return <>
        <nav class="navbar navbar-expand-lg bg-Light" style={{ margin: 5 }}>
            <div class="container-fluid">
                <Link to="/" class="navbar-brand">CaratLane</Link>
                <div className='col-sm-6 d-flex me-5'>
                    <input className='form-control' type="search" placeholder='search anything' />
                    {/* <i class="bi bi-search" ></i> */}
                </div >
                <button className='btn btn-sm rounded-3 btn-outline-danger' style={{ backgroundColor: "#e5daff" }}>
                    <img src="https://caratlane-live-product-images.s3.ap-south-1.amazonaws.com/media/static/images/discovery/responsive-hamburger-menu/products-and-services/pop-1x.png" alt="" />
                </button>
                <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNavAltMarkup">
                    <span class="navbar-toggler-icon"></span>
                </button>
                <div class="collapse navbar-collapse justify-content-end " id="navbarNavAltMarkup">
                    <div class="navbar-nav gap-2">
                        <Link to="/account" class="nav-link"><i class="bi bi-person-fill"></i></Link>
                        <Link to="/wishlist" class="nav-link"><i class="bi bi-heart-fill"></i></Link>
                        <Link to="/cart" class="nav-link"><i class="bi bi-cart-plus-fill"></i></Link>
                    </div>
                </div>
            </div>
        </nav>

    </>
}

export default Navbar