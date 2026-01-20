import React from 'react'
import { TbBrandMeta } from 'react-icons/tb'
import { IoLogoInstagram } from "react-icons/io"
import { RiTwitterXLine } from 'react-icons/ri'

const Topbar = () => {
  return (
    <div className="bg-[#ea2e0e] text-white">
      <div className="container mx-auto flex justify-between items-center py-4">
        
        {/* Left Section - Social Icons (Hidden on small screens) */}
        <div className="hidden md:flex items-center space-x-4">
          <a href="#" className="hover:text-gray-300">
            <TbBrandMeta className="h-5 w-5" />
          </a>
          <a href="#" className="hover:text-gray-300">
            <IoLogoInstagram className="h-5 w-5" />
          </a>
          <a href="#" className="hover:text-gray-300">
            <RiTwitterXLine className="h-4 w-4" />
          </a>
        </div>

        {/* Center Section - Shipping Text (Always visible) */}
        <div className="text-sm text-center flex-1">
          <span>We ship worldwide - Fast and reliable shipping!</span>
        </div>

        {/* Right Section - Phone Number (Hidden on small screens) */}
        <div className="hidden md:block text-sm">
          <a href="tel:+9545373721" className="hover:text-gray-300">
            +1 (234) 567-890
          </a>
        </div>
      </div>
    </div>
  )
}

export default Topbar
