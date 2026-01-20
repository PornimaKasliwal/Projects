


 import React, { useEffect, useRef, useState } from "react";
import { FaFilter } from "react-icons/fa";
import FilterSidebar from "../components/Products/FilterSidebar";
import SortOptions from "../components/Products/SortOptions";
import ProductGrid from "../components/Products/ProductGrid";

const CollectionPage = () => {
  const [product, setProduct] = useState([]);
  const [priceRange, setPriceRange] = useState(100); // ✅ price range state
  const sidebarRef = useRef(null);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const toggleSidebar = () => {
    setIsSidebarOpen(!isSidebarOpen);
  };

  const handleClickOutside = (e) => {
    if (sidebarRef.current && !sidebarRef.current.contains(e.target)) {
      setIsSidebarOpen(false);
    }
  };

  useEffect(() => {
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  useEffect(() => {
    setTimeout(() => {
      const fetchedProducts = [
        {
          _id: 1,
          name: "Classy Outfits",
          price: 1000,
          images: [
            {
              url: "https://askthegentleman.com/wp-content/uploads/brown-sweater-blue-button-down-shirt-navy-pants-white-shoes-1200x1719.jpg",
            },
          ],
        },
        {
          _id: 2,
          name: "Hawaline shirts",
          price: 700,
          images: [
            {
              url: "https://i.ebayimg.com/images/g/jBAAAOSws9FiRRPB/s-l1200.webp",
            },
          ],
        },
        {
          _id: 3,
          name: "Thermal Turtleneck Sweater Long Sleeve",
          price: 700,
          images: [
            {
              url: "https://m.media-amazon.com/images/I/71FcLPLqirL._AC_UL1500_.jpg",
            },
          ],
        },
        {
          _id: 4,
          name: "Gym Reflective T-shirt",
          price: 700,
          images: [
            {
              url: "https://i.pinimg.com/originals/f1/be/60/f1be608872cb56f30df7d252e3971562.png",
            },
          ],
        },
        {
          _id: 5,
          name: "Skinny Fit Tracksuit",
          price: 2999,
          images: [
            {
              url: "https://i.pinimg.com/originals/f6/bf/18/f6bf18e9c546da1d10346df030505b87.jpg",
            },
          ],
        },
        {
          _id: 6,
          name: "Pathani Suit",
          price: 700,
          images: [
            {
              url: "https://i.pinimg.com/originals/c6/dc/fb/c6dcfb829d86ab5ca6545139ea83ebc3.jpg",
            },
          ],
        },
        {
          _id: 7,
          name: "Pool Party Outfit",
          price: 700,
          images: [
            {
              url: "https://i.pinimg.com/736x/86/4b/fe/864bfe649899aeade88177b76b8d7cfe.jpg",
            },
          ],
        },
        {
          _id: 8,
          name: "Party Wear",
          price: 700,
          images: [
            {
              url: "https://www.outfittrends.com/wp-content/uploads/2015/08/party-outfits-for-men2.jpg",
            },
          ],
        },
        {
          _id: 8,
          name: "Baggy Jeans",
          price: 700,
          images: [
            {
              url: "https://images-cdn.ubuy.co.in/64325fea5100f35a4914b244-mens-fashion-baggy-jeans-loose-fit.jpg",
            },
          ],
        },
        {
          _id: 8,
          name: "Joggers Jeans",
          price: 700,
          images: [
            {
              url: "https://i.pinimg.com/originals/af/0f/5b/af0f5b9b9fee965991777087ce9ebe73.png",
            },
          ],
        },
        {
          _id: 8,
          name: "Short Jeans",
          price: 700,
          images: [
            {
              url: "https://i.pinimg.com/originals/dd/ee/77/ddee7729656babf875937629be76cfdd.jpg",
            },
          ],
        },
        {
          _id: 8,
          name: "T-Shirts",
          price: 700,
          images: [
            {
              url: "https://i.pinimg.com/736x/74/72/1c/74721cc9b4ae7b2b8762a5934f037fc5.jpg",
            },
          ],
        },
      ];
      setProduct(fetchedProducts);
    }, 1000);
  }, []);

  return (
    <>
      <div className="flex flex-col lg:flex-row">
        {/* Mobile Filter Button */}
        <button
          onClick={toggleSidebar}
          className="lg:hidden border p-2 flex justify-center items-center m-2 rounded-md"
        >
          <FaFilter className="mr-2" />
          Filters
        </button>

        {/* Sidebar */}
        <div
          ref={sidebarRef}
          className={`${isSidebarOpen ? "translate-x-0" : "-translate-x-full"}
            fixed inset-y-0 left-0 z-50 w-64 bg-white shadow-lg transition-transform duration-300 
            lg:static lg:translate-x-0 lg:shadow-none`}
        >
          <FilterSidebar />
        </div>

        {/* Main Content */}
        <div className="flex-grow p-4">
          <h2 className="text-2xl uppercase mb-4">All Collection</h2>

          {/* Sort Options */}
          <SortOptions />

         

          {/* Product Grid */}
          <ProductGrid products={product} />
        </div>
      </div>
    </>
  );
};

export default CollectionPage;
