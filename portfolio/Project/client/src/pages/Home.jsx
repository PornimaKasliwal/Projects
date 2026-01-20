import React from 'react'
import img from '../assets/img2.jpg'
import PopularDestinatin from '../components/PopularDestinatin'
import Services from '../components/Services'
import Clients from '../components/Clients'
import Navbar from '../components/Navbar'
import Layout from '../components/Layout'
import Footer from '../components/Footer'


const Home = () => {
    return <>
        {/* <Layout> */}
        <div className='relative h-screen bg-center'
            style={{
                backgroundImage: `url(${img})`,
                backgroundSize: 'cover',
                backgroundPosition: 'center',
                height: '100vh',
                color: 'white',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
            }}>
            <div className='absolute inset-0 bg-opacity-50 flex flex-col items-center justify-center'>
                <h1 className='text-4xl md:text-6xl font-bold text-white mb-4 shadow-lg'>Explore the World with us</h1>
                <p className='text-lg md:text-2xl text-light mb-8 shadow-lg'>Discover amazing places at exclusive deals</p>
                <a href="/register">
                    <button
                        className='shadow-lg border text-white px-6 py-2 rounded-full text-lg md:text-xl hover:bg-blue-500 transform transition duration-300 hover: scale-105'
                    >Get Started</button>
                </a>
            </div>
        </div>
        <PopularDestinatin />
        <Services />
        <Clients />
        <Footer />
        {/* </Layout > */}
    </>

}

export default Home

// bill spliter app
// society 