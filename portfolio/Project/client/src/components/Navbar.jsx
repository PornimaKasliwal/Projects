import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { FaBars } from "react-icons/fa6"
import { FaTimes } from "react-icons/fa"

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false)
    return <>
        <nav className='fixed p-1 top-0 right-0 left-0 shadow-lg z-50 bg-white'>
            <div className='container px-4 flex justify-between item-center p-3'>
                <h3 className='text-2xl font-bold text-black'>Travel</h3>
                <div className='hidden md:flex space-x-4 text-sm font-bold item-center'>
                    <Link to="/" className='px-6 py-2 hover:bg-gray-600 hover:text-white text-black'>Home</Link>
                    <Link to="/" className='px-6 py-2 hover:bg-gray-600 hover:text-white text-black'>Gallery</Link>
                    <Link to="/" className='px-6 py-2 hover:bg-gray-600 hover:text-white text-black'>Contact</Link>
                    <Link to="/" className='px-6 py-2 hover:bg-gray-600 hover:text-white text-black'>About</Link>
                    <button className='py-2 px-6 border hover:bg-gray-300 text-black'>Login</button>
                </div>
                <div className='md:hidden'>
                    <button onClick={() => setIsOpen(!isOpen)}>
                        {
                            isOpen ? <FaTimes style={{ color: 'black' }} />
                                : <FaBars style={{ color: 'black' }} />
                        }
                    </button>
                </div>
            </div>

            {
                isOpen && (
                    <div className='md:hidden flex space-y-6 py-4 flex-col bg-white item-center text-black' >
                        <Link to="/" className='px-6 py-2 hover:bg-gray-300 gover:text-white'>Home</Link>
                        <Link to="/gallery" className='px-6 py-2 hover:bg-gray-300 gover:text-white'>Gallery</Link>
                        <Link to="/contact" className='px-6 py-2 hover:bg-gray-300 gover:text-white'>Contact</Link>
                        <Link to="/about" className='px-6 py-2 hover:bg-gray-300 gover:text-white'>About</Link>
                        <button className='py-2 px-6 border bg-gray-300'>Login</button>
                    </div>
                )
            }
        </nav>
    </>
}

export default Navbar

{/* <Link to="/" className='text-black flex space-y-5 py-4 flex-col text-2xl '>Home</Link>
                <Link to="/" className='text-black flex space-y-5 py-4 flex-col'>Gallary</Link>
                <Link to="/" className='text-black flex space-y-5 py-4 flex-col'>Contact</Link>
                <Link to="/" className='text-black flex space-y-5 py-4 flex-col'>About</Link> */}   