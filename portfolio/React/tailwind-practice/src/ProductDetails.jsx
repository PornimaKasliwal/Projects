import React from 'react'

const ProductDetails = () => {
    return <div className=' min-h-96 grid  md:grid-cols-2'>
        <div className='bg-white p-12' >
            <div className='bg-text-gray-600'>
                <span>Travel</span>
                <span className='mx-3'>/</span>
                <span>Bags</span>
            </div>
            <h1 className='text-4xl font-semibold'>Lorem, ipsum dolor.</h1>

            <div className='flex gap-3 my-4'>
                <span className='text-xl'>$200</span>
                <span>|</span>
                <div>
                    <span className='text-orange-400 bi bi-star-fill'></span>
                    <span className='text-orange-400 bi bi-star-fill'></span>
                    <span className='text-orange-400 bi bi-star-fill'></span>
                    <span className='text-orange-400 bi bi-star-fill'></span>
                    <span className='text-orange-400 bi bi-star'></span>
                    <span className='text-gray-400 ml-2'>1624 review</span>
                </div>
            </div>
            <div className='text-gray-400'>
                Lorem ipsum dolor sit amet, consectetur adipisicing elit. Voluptate tenetur dolores ut soluta laborum optio ex corrupti facere alias voluptatibus quasi nostrum, hic nemo quia esse. Blanditiis quidem esse modi?
            </div>
            <div className='flex gap-4  items-center my-4'>
                <span className=' text-green-400 text-2xl bi bi-check2'></span>
                <span>in stock and ready to ship</span>
            </div>
            <div className='flex gap-4'>
                <div className='p-6 border border-blue-600 rounded-md flex-1' >
                    <div className='font-semibold'>18 L</div>
                    <p className='text-gray-500'>Lorem ipsum dolor sit amet.</p>
                </div>
                <div className='p-6 border border-gray-300 rounded-md flex-1'>
                    <div className='font-semibold'>20 L</div>
                    <div className='text-gray-500'>Lorem ipsum dolor sit amet.</div>

                </div>

            </div>
            <div className='py-4 text-gray-400'>what size should i buy <span className='  text-gray-400 bi bi-question-circle'></span></div>
            <button className='bg-blue-500 w-full rounded-md p-4 text-gray-100'>Add to bag</button>
            <div className='text-center my-4 text-gray-500'>
                <span className='bi bi-shield-check me-2'></span>
                <span>Lifetime Gaurantee</span>
            </div>

        </div>
        <div>
            <img src="https://tailwindui.com/plus/img/ecommerce-images/product-page-04-featured-product-shot.jpg" alt="" />
        </div>

    </div>


}

export default ProductDetails