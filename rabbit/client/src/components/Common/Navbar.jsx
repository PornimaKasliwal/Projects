


// import React, { useState } from 'react'
// import { Link } from "react-router-dom"
// import { HiOutlineUser, HiOutlineShoppingBag, HiBars3BottomRight } from "react-icons/hi2"
// import SearchBar from './SearchBar'
// import CartDrawer from '../Layout/CartDrawer'
// import { IoMdClose } from 'react-icons/io'

// const Navbar = () => {
//   const [drawerOpen, setDrawerOpen] = useState(false)
//   const [navDrawerOpen, setNavDrawerOpen] = useState(false);
//   const toogleNavDrawer =()=>{
//     setNavDrawerOpen(!navDrawerOpen)
//   }

//   const toggleCartDrawer = () => {
//     setDrawerOpen(prev => !prev)
//   }

//   return (
//     <>
//       <nav className='container mx-auto flex items-center justify-between py-4 px-6'>
//         {/* Left - Logo */}
//         <div>
//           <Link to="/" className="text-2xl font-medium">
//             Rabbit
//           </Link>
//         </div>

//         {/* Center Navigation Links */}
//         <div className='hidden md:flex space-x-6'>
//           <Link to="/collection/all" className='text-gray-700 hover:text-black text-sm font-medium uppercase'>Men</Link>
//           <Link to="#" className='text-gray-700 hover:text-black text-sm font-medium uppercase'>Women</Link>
//           <Link to="#" className='text-gray-700 hover:text-black text-sm font-medium uppercase'>Top Wear</Link>
//           <Link to="#" className='text-gray-700 hover:text-black text-sm font-medium uppercase'>Bottom Wear</Link>
//         </div>

//         {/* Right - Icons */}
//         <div className='flex items-center space-x-4'>
//           <Link to="/admin" className='block bg-blackpx-2 rounded text-sm text-white'>Admin</Link>
//           <Link to="/profile" className='hover:text-black'>
//             <HiOutlineUser className='h-6 w-6 text-gray-700' />
//           </Link>

//           {/* Shopping Bag with badge */}
//           <button onClick={toggleCartDrawer} className='relative hover:text-black'>
//             <HiOutlineShoppingBag className='h-6 w-6 text-gray-700' />
//             <span className='absolute -top-1 -right-2 bg-[#ea2e0e] text-white text-xs rounded-full px-1.5 py-0.5'>
//               4
//             </span>
//           </button>

//           {/* Search */}
//           <SearchBar />

//           {/* Mobile menu icon */}
//           <button onClick={toogleNavDrawer} className='md:hidden'>
//             <HiBars3BottomRight className='h-6 w-6 text-gray-700' />
//           </button>
//         </div>
//       </nav>

//       {/* Cart Drawer */}
//       <CartDrawer drawerOpen={drawerOpen} toggleCartDrawer={toggleCartDrawer} />
      
//       {/* Mobile Navigation */}
//       <div className={`fixed top-0 w-3/4 sm:1/2 md:w-1/3 h-full bg-white shadow-lg transform transition-transform duration-300 z-50 ${ navDrawerOpen 
//         ? "translate-x-0"
//          :"-translate-x-full"}`}>
//           <div className='flex justify-end p-4'>
//             <button onClick={toogleNavDrawer}>
//               <IoMdClose className='h-6 w-6 text-gray-600'/>
//             </button>
//           </div>
//           <div className='p-4'>
//             <h2 className='text-xl font-semiboldmb-4'>Menu</h2>
//             <nav className='space-y-4'>
//               <Link to="#" onClick={toogleNavDrawer} className='block text-gray-600 hover:text-black'>
//               Men
//               </Link>
//               <Link to="#" onClick={toogleNavDrawer} className='block text-gray-600 hover:text-black'>
//               Women
//               </Link>
//               <Link to="#" onClick={toogleNavDrawer} className='block text-gray-600 hover:text-black'>
//           Top Wear
//               </Link>
//               <Link to="#" onClick={toogleNavDrawer} className='block text-gray-600 hover:text-black'>
//             Bottom Wear
//               </Link>
//             </nav>
//           </div>
//          </div>
//     </>
//   )
// }

// export default Navbar

 import React, { useState, useEffect } from 'react'
import { Link } from "react-router-dom"
import { HiOutlineUser, HiOutlineShoppingBag, HiBars3BottomRight } from "react-icons/hi2"
import { IoMdClose } from 'react-icons/io'
import SearchBar from './SearchBar'
import CartDrawer from '../Layout/CartDrawer'

const Navbar = () => {
  const [drawerOpen, setDrawerOpen] = useState(false)
  const [navDrawerOpen, setNavDrawerOpen] = useState(false)

  const toggleNavDrawer = () => {
    setNavDrawerOpen(!navDrawerOpen)
  }

  const toggleCartDrawer = () => {
    setDrawerOpen(prev => !prev)
  }

  // Prevent background scrolling when mobile nav is open
  useEffect(() => {
    document.body.style.overflow = navDrawerOpen ? "hidden" : "auto"
  }, [navDrawerOpen])

  return (
    <>
      <nav className='container mx-auto flex items-center justify-between py-4 px-6'>
        {/* Left - Logo */}
        <div>
          <Link to="/" className="text-2xl font-medium">
            Rabbit
          </Link>
        </div>

        {/* Center Navigation Links (Desktop) */}
        <div className='hidden md:flex space-x-6'>
          <Link to="/collection/all" className='text-gray-700 hover:text-black text-sm font-medium uppercase'>Men</Link>
          <Link to="#" className='text-gray-700 hover:text-black text-sm font-medium uppercase'>Women</Link>
          <Link to="#" className='text-gray-700 hover:text-black text-sm font-medium uppercase'>Top Wear</Link>
          <Link to="#" className='text-gray-700 hover:text-black text-sm font-medium uppercase'>Bottom Wear</Link>
        </div>

        {/* Right - Icons */}
        <div className='flex items-center space-x-4'>
          <Link to="/admin" className='block bg-black px-2 rounded text-sm text-white'>Admin</Link>
          <Link to="/profile" className='hover:text-black' aria-label="Profile">
            <HiOutlineUser className='h-6 w-6 text-gray-700' />
          </Link>

          {/* Shopping Bag with badge */}
          <button 
            onClick={toggleCartDrawer} 
            className='relative hover:text-black' 
            aria-label="Cart"
          >
            <HiOutlineShoppingBag className='h-6 w-6 text-gray-700' />
            <span className='absolute -top-1 -right-2 bg-[#ea2e0e] text-white text-xs rounded-full px-1.5 py-0.5'>
              4
            </span>
          </button>

          {/* Search */}
          <SearchBar />

          {/* Mobile menu icon */}
          <button onClick={toggleNavDrawer} className='md:hidden' aria-label="Menu">
            <HiBars3BottomRight className='h-6 w-6 text-gray-700' />
          </button>
        </div>
      </nav>

      {/* Cart Drawer */}
      <CartDrawer drawerOpen={drawerOpen} toggleCartDrawer={toggleCartDrawer} />
      
      {/* Mobile Navigation */}
      <div 
        className={`fixed top-0 w-3/4 sm:w-1/2 md:w-1/3 h-full bg-white shadow-lg transform transition-transform duration-300 z-50 
          ${navDrawerOpen ? "translate-x-0" : "-translate-x-full"}`}
      >
        <div className='flex justify-end p-4'>
          <button onClick={toggleNavDrawer} aria-label="Close Menu">
            <IoMdClose className='h-6 w-6 text-gray-600'/>
          </button>
        </div>
        <div className='p-4'>
          <h2 className='text-xl font-semibold mb-4'>Menu</h2>
          <nav className='space-y-4'>
            <Link to="#" onClick={toggleNavDrawer} className='block text-gray-600 hover:text-black'>Men</Link>
            <Link to="#" onClick={toggleNavDrawer} className='block text-gray-600 hover:text-black'>Women</Link>
            <Link to="#" onClick={toggleNavDrawer} className='block text-gray-600 hover:text-black'>Top Wear</Link>
            <Link to="#" onClick={toggleNavDrawer} className='block text-gray-600 hover:text-black'>Bottom Wear</Link>
          </nav>
        </div>
      </div>
    </>
  )
}

export default Navbar


