import React from "react";
import { Link } from "react-router-dom";

const ProductGrid = ({ products }) => {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 justify-items-center">
      {products.map((product, index) => (
        <Link
          key={`${product._id || index}-${index}`} // ✅ safe unique key
          to={`/product/${product._id}`}
          className="block w-full max-w-xs"
        >
          <div className="bg-white p-4 rounded-lg shadow hover:shadow-lg transition flex flex-col h-full">
            {/* Image Wrapper */}
            <div className="w-full h-64 md:h-72 lg:h-64 mb-4 overflow-hidden rounded-lg">
              <img
                src={product.images?.[0]?.url}
                alt={product.name}
                className="w-full h-full object-cover hover:scale-105 transition duration-300"
              />
            </div>

            {/* Info */}
            <div className="mt-auto">
              <h3 className="text-lg font-semibold mb-2">{product.name}</h3>
              <p className="text-gray-800 font-bold text-sm tracking-tighter">
                ₹{product.price}
              </p>
            </div>
          </div>
        </Link>
      ))}
    </div>
  );
};

export default ProductGrid;
