


 import React from 'react';
import heroImg from "../../assets/rabbit-hero.webp";
import { Link } from 'react-router-dom';

const Hero = () => {
  return (
    <section className='relative'>
      <img 
        src={heroImg} 
        alt="Rabbit" 
        className='w-full h-[400px] md:h-[600px] lg:h-[750px] object-cover' 
      />
      <div className='absolute inset-0 flex items-center justify-center'>
        <div className='text-center text-white p-6'>
          <h1 className='text-4xl md:text-6xl lg:text-8xl font-bold tracking-tighter uppercase mb-4'>
            VACATION <br /> Ready
          </h1>
          <p className='text-sm md:text-lg mb-6'>
            Explore our vacation-ready outfits with fast worldwide shipping
          </p>
          <Link 
            to="/collection/women"  // <-- Set this to the page you want
            className='bg-white text-gray-950 px-6 py-2 rounded-sm text-lg hover:bg-gray-200 transition'
          >
            Shop Now
          </Link>
        </div>
      </div>
    </section>
  );
}

export default Hero;

