import React from 'react';
import { FaConciergeBell, FaHotel, FaPlane, FaUmbrellaBeach } from 'react-icons/fa';

const service = [
    {
        icons: <FaPlane className='text-4xl text-blue-500' />,
        title: 'Flight Booking',
        description: 'We providing easy and quick flight booking services to make your travel hassel-free'
    },

    {
        icons: <FaHotel className='text-4xl text-blue-500' />,
        title: 'Hotel Booking',
        description: 'Book hotels at the best prices with our exclusive deals and discounts'
    },
    {
        icons: <FaUmbrellaBeach className='text-4xl text-blue-500' />,
        title: 'Beach Tours',
        description: 'Enjoy relaxing beach tour with all-inclusive packages and guided tours'
    },
    {
        icons: <FaConciergeBell className='text-4xl text-blue-500' />,
        title: 'Concierge Services',
        description: 'Get personalized concierge services for  a seamless travel-experince.'
    },


];

const Services = () => {
    return (
        <div className='py-12 bg-gray-100 text-black' >
            <div className='container mx-auto px-4 '>
                <h2 className='text-3xl font-bold text-center mb-8 text-black'>Services</h2>
                <div className='grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4'>
                    {service.map((service, index) => (
                        <div key={index} className='bg-white rounded-lg shadow-md  p-8 items-center overflow-hidden cursor-pointer transform-transition duration-300 hover:scale-110'>
                            <div className='mb-4'>{service.icons}</div>

                            <h3 className='text-xl font-bold mb-2'>{service.title}</h3>
                            <p className='text-gray-600'>{service.description}</p>


                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default Services;
