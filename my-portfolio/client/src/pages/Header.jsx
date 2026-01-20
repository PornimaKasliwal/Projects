import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { Menu, X } from 'lucide-react'

const Header = () => {
    const [menuOpen, setMenuOpen] = useState(false)

    return (
        <header className="p-6 flex justify-between items-center border-b border-gray-700 relative z-50">
            <strong className="text-xl font-bold text-yellow-400">
                Pornima's <span className="text-white">Portfolio</span>
            </strong>

            {/* Hamburger for small screens */}
            <button
                className="md:hidden text-white"
                onClick={() => setMenuOpen(!menuOpen)}
                aria-label="Toggle menu"
            >
                {menuOpen ? <X /> : <Menu />}
            </button>

            {/* Desktop Menu */}
            <nav className="hidden md:flex md:space-x-6 md:items-center">
                <Link to="/" className="hover:text-yellow-500 text-white">Home</Link>
                <Link to="/about" className="hover:text-yellow-500 text-white">About</Link>
                <Link to="/project" className="hover:text-yellow-500 text-white">Project</Link>
                <Link to="/skills" className="hover:text-yellow-500 text-white">Skills</Link>
                <Link
                    to="/contact"
                    className="hover:text-yellow-500 text-white border-2 p-1.5 px-5 rounded-2xl"
                >
                    Contact me
                </Link>
            </nav>

            {/* Mobile Menu */}
            {menuOpen && (
                <nav className="absolute top-full left-0 right-0 bg-gray-800 flex flex-col space-y-4 p-6 md:hidden z-50 shadow-lg border-t border-gray-700">
                    <Link
                        to="/"
                        className="hover:text-yellow-500 text-white"
                        onClick={() => setMenuOpen(false)}
                    >
                        Home
                    </Link>
                    <Link
                        to="/about"
                        className="hover:text-yellow-500 text-white"
                        onClick={() => setMenuOpen(false)}
                    >
                        About
                    </Link>
                    <Link
                        to="/project"
                        className="hover:text-yellow-500 text-white"
                        onClick={() => setMenuOpen(false)}
                    >
                        Project
                    </Link>
                    <Link
                        to="/skills"
                        className="hover:text-yellow-500 text-white"
                        onClick={() => setMenuOpen(false)}
                    >
                        Skills
                    </Link>
                    <Link
                        to="/contact"
                        className="hover:text-yellow-500 text-white border-2 p-1.5 px-5 rounded-2xl"
                        onClick={() => setMenuOpen(false)}
                    >
                        Contact me
                    </Link>
                </nav>
            )}
        </header>
    )
}

export default Header
