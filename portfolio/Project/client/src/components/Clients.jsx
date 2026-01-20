import React from 'react';
import { FaConciergeBell, FaHotel, FaPlane, FaUmbrellaBeach } from 'react-icons/fa';

const testimonaials = [
    {
        name: 'John ',
        image: 'https://images.unsplash.com/photo-1508341591423-4347099e1f19?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTh8fG1lbnxlbnwwfHwwfHx8MA%3D%3D',
        text: 'Amazing experience! The tour gides were knowledgeable and the destinations were breath taking .',
        location: 'London, UK'
    },
    {
        name: 'Revati ',
        image: 'https://wallpapercave.com/wp/wp7463335.jpg',
        text: 'This travel agency provided excellent service and helped us plan the perfect vacation.Highly recommend!',
        location: 'New York, USA'
    },
    {
        name: 'ANUJ',
        image: 'https://i.pinimg.com/originals/a1/1c/b5/a11cb521eb3d0951fc49163f861dac09.jpg',
        text: 'Great customer service and fantastic travel packages . Will definitely book with them agian .',
        location: 'Sydney , Australia'
    }


];

const Clients = () => {
    return (
        <div className='py-12 bg-gray-100 text-black' >
            <div className='container mx-auto px-4 '>
                <h2 className='text-3xl font-bold text-center mb-8 text-black'> What Our Clients Say</h2>
                <div className='grid gap-6 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3'>
                    {testimonaials.map((testimonaials, index) => (
                        <div key={index} className='bg-white rounded-lg shadow-md p-6 text-center overflow-hidden cursor-pointer transform-transition duration-300 hover:scale-110'>
                            <img src={testimonaials.image} alt="" className='w-24 h-24 rounded-full mx-auto mb-4' />

                            <h3 className='text-xl font-bold mb-2'>{testimonaials.name}</h3>
                            <p className='text-gray-600'>{testimonaials.location}</p>
                            <p className='text-gray-600 it'>{testimonaials.text}</p>

                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default Clients;
