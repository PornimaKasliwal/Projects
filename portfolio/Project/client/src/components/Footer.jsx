import React from 'react'
import { FaFacebook, FaInstagram, FaTwitter, FaYoutube } from 'react-icons/fa'
import { Link } from 'react-router-dom'

const Footer = () => {
    return (
        <div className='bg-gray-800 p-4'>
            <div className='grid grid-cols-1 md:grid-cols-3'>
                <div>
                    <h2>Travel Agency</h2>
                    <p>Your trusted partner for unforgettable travel experience. Explore the World with us .</p>
                </div>
                <div>
                    <h2>Quick Links</h2>
                    <div>
                        <Link to='/'>Home</Link>
                        <Link to='/gallery'>Gallery</Link>
                        <Link to='/contact'>Contact</Link>
                        <Link to='/about'>About</Link>
                    </div>
                </div>
                <div>
                    <h2>Follow Us</h2>
                    <div>
                        <FaFacebook />
                        <FaInstagram />
                        <FaTwitter />
                        <FaYoutube />
                    </div>
                    <form>
                        <input type="email" placeholder='Enter Your Email' />
                        <button>Subscribe</button>
                    </form>
                </div>
            </div>
            <div className='flex-justify-between border-t'>
                <p> 2024 Travel Agency. All rights reserved .</p>
                <div>
                    <Link to="">Privacy Policy</Link>
                    <Link to="">Terms Of services</Link>
                </div>
            </div>
        </div>
    )
}

export default Footer