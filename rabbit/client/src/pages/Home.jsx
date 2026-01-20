import React from 'react'
import Hero from '../components/Layout/Hero'
import GenderCollectionsSection from '../components/Products/GenderCollectionsSection'
import NewArrivals from '../components/Products/NewArrivals'
import ProductDetails from '../components/Products/ProductDetails'
import ProductGrid from '../components/Products/ProductGrid'
import FeaturedCollection from '../components/Products/FeaturedCollection'
import FeaturesSection from '../components/Products/FeaturesSection'

const placeholderProducts =[
  
    {_id:1,
    name:"Western Wear",
    price:1000,
    images:[{url :"https://5.imimg.com/data5/SELLER/Default/2024/8/446970832/IU/OU/QY/60966013/d3-500x500.jpg"}]
  },
  {
    _id:2,
    name:"Gown Style",
    price:700,
    images:[{url :"https://i.pinimg.com/originals/59/57/b1/5957b10b5944c6a1a9f0e69f0483c2bb.jpg"}]
  },
  {
    _id:3,
    name:"Stylish Jeans and Top",
    price:700,
    images:[{url :"https://images.bewakoof.com/utter/content/2690/content_Shrug_with_jeans.jpg"}]
  },
  {
    _id:4,
    name:"Indo-western Dress",
    price:700,
    images:[{url :"https://cdn0.weddingwire.in/articles/images/3/0/5/2/img_62503/latest-designer-indo-western-dresses-mishruofficial-dhoti.jpg"}]
  },
    {_id:5,
    name:"Indo-western Saree",
    price:1000,
    images:[{url :"https://cdn0.weddingwire.in/articles/images/9/8/6/0/img_20689/indo-western-saree-aisha-rao-official-the-classy-cape-style.jpg"}]
  },
  {
    _id:6,
    name:"Jumpsuit",
    price:700,
    images:[{url :"https://i.pinimg.com/originals/8d/90/c5/8d90c50403195971776338bd16100cf8.jpg"}]
  },
  {
    _id:7,
    name:"Palazzo Pant Set",
    price:700,
    images:[{url :"https://i.pinimg.com/originals/32/7a/9e/327a9ed15ca449fa32115894c4fd9c2c.png"}]
  },
  {
    _id:8,
    name:"Short One Piece",
    price:700,
    images:[{url :"https://4.imimg.com/data4/PJ/KM/MY-25418762/short-one-piece-dress-500x500.jpg"}]
  },
]

const Home = () => {
  return <>
  <Hero/>
  <GenderCollectionsSection/>
  <NewArrivals/>

  {/*  Best Sellers  */}
  <h2 className='text-3xl text-center font-bold mb-4 '>Best Seller</h2>
  <ProductDetails/>

  <div className='container mx-auto'>
    <h2 className='text-3xl text-center font-bold mb-4'>
      Top Wears for Women
    </h2>
    <ProductGrid products={placeholderProducts}/>
  </div>
  <FeaturedCollection/>
  <FeaturesSection/>
  </>
}

export default Home