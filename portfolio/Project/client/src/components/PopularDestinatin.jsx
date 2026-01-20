import React from 'react';

const destinations = [
    {
        image: 'https://wallpaperaccess.com/full/107743.jpg',
        title: 'India,England',
        description: 'A land of incredible diversity—where ancient traditions, colorful festivals, and breathtaking landscapes create a truly unforgettable experience.'
    },

    {
        image: 'https://faro.travel/blog/wp-content/uploads/2018/03/shutterstock_599071352-1-e1520398909243.jpg',
        title: 'Bali, Indonesia',
        description: 'Bali is a living postcard, an Indonesian paradise that feels like a fantasy.'
    },
    {
        image: 'https://media.timeout.com/images/103897464/750/562/image.jpg',
        title: 'New York, USA',
        description: 'New York City is the largest city in the United States and home to many world-famous attractions.'
    },
    {
        image: 'https://media.vogue.in/wp-content/uploads/2018/04/Your-ultimate-guide-to-Tokyo-Japan1.jpg',
        title: 'Tokyo, Japan',
        description: 'Tokyo offers a seemingly unlimited choice of entertainment, shopping, cultural attractions, and dining.'
    },
    {
        image: 'https://www.explorebees.com/city/Singapore.jpg',
        title: 'Singapore,Malaysia',
        description: 'A modern marvel blending culture, nature, and innovation—where skyscrapers meet lush gardens and street food delights.'
    },
    {
        image: 'https://res.cloudinary.com/du5jifpgg/image/upload/t_opengraph_image/Header%20Home/Home_tour_Eiffel_CRT_IDF-A.G_Photographe_202006.jpg',
        title: 'Paris, France',
        description: 'The City of Light draws millions of visitors every year with its unforgettable ambiance.'
    },
    {
        image: 'https://getwallpapers.com/wallpaper/full/3/f/8/1498882-china-desktop-wallpaper-1920x1080-iphone.jpg',
        title: 'Korea, China',
        description: 'A captivating blend of tradition and innovation—Korea enchants with historic palaces, vibrant street markets, scenic mountains, and the global energy of K-pop high-tech lifestyle.'
    },
    {
        image: 'https://images.travelandleisureasia.com/wp-content/uploads/sites/2/2023/11/29111159/lauterbrunnen.jpeg',
        title: 'Switzerland,Germany',
        description: 'A picture-perfect paradise known for its snow-capped Alps, crystal-clear lakes, and charming villages offers natural beauty, luxury, and serenity all in one.'
    },

];

const PopularDestinatin = () => {
    return (
        <div className='py-12 bg-gray-100 text-black' >
            <div className='container mx-auto px-4 '>
                <h2 className='text-3xl font-bold text-center mb-8 text-black'>Popular Destinations</h2>
                <div className='grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4'>
                    {destinations.map((city, index) => (
                        <div key={index} className='bg-white rounded-lg shadow-md overflow-hidden cursor-pointer'>
                            <img src={city.image} alt={city.title} className='w-full h-48 object-cover transform-transition duration-300 hover:scale-110' />
                            <div className='p-4'>
                                <h3 className='text-xl font-bold mb-2'>{city.title}</h3>
                                <p className='text-gray-600'>{city.description}</p>

                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default PopularDestinatin;
