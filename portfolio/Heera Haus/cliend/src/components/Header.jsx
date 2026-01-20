import React from 'react'

const Header = () => {
    return <header>
        <div className='d-flex justify-content-evenly gap-2' style={{ backgroundColor: "#4f3267", padding: "5px", color: "white" }}>
            <button class="nav-link" href="#">Rings</button>
            <button class="nav-link" href="#">Earring</button>
            <button class="nav-link" href="#">Bracelets & Bangels</button>
            <button class="nav-link" href="#">Solitaries</button>
            <button class="nav-link" href="#">Mangalsutras</button>
            <button class="nav-link" href="#">Necklaces & Pendants</button>
            <button class="nav-link" href="#">More Jewellery</button>
            <button class="nav-link" href="#">Silver By Shaya</button>
            <button class="nav-link" href="#">Gifting</button>
            <button class="nav-link" href="#">Trending</button>
            <button class="nav-link" href="#">Collection</button>
            <div className="dropdown">
                <button className='btn btn-outline-light dropdown-toggle' style={{ backgroundColor: "#6b4887", color: "white" }} type='button' id="dropdownMenuButton1" data-bs-toggle="dropdown">
                    Services
                </button>
                <ul class="dropdown-menu">
                    <li><a className='"dropdown-item' href="">Try-at-Home</a></li>
                    <li><a class="dropdown-item" href="#">Video Call</a></li>

                </ul>
            </div>
        </div>
    </header>
}

export default Header