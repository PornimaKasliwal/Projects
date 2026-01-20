import React, { useState } from 'react';
import { RiDeleteBin3Line } from 'react-icons/ri';

const CartContents = () => {
  const [cartProducts, setCartProducts] = useState([
    {
      productId: 1,
      name: "T-shirt",
      size: "M",
      color: "Black",
      quantity: 1,
      price: 500,
      image: "https://picsum.photos/200?random=1"
    },
    {
      productId: 2,
      name: "Jeans",
      size: "L",
      color: "Gray",
      quantity: 1,
      price: 800,
      image: "https://picsum.photos/200?random=2"
    }
  ]);

  const [selectedProductId, setSelectedProductId] = useState(null);

  // Handlers for quantity
  const handleQuantityChange = (productId, delta) => {
    setCartProducts(prev =>
      prev.map(product =>
        product.productId === productId
          ? { ...product, quantity: Math.max(1, product.quantity + delta) }
          : product
      )
    );
  };

  const handleDelete = (productId) => {
    setCartProducts(prev => prev.filter(product => product.productId !== productId));
    if (selectedProductId === productId) setSelectedProductId(null);
  };

  const handleSelectProduct = (productId) => {
    setSelectedProductId(productId);
  };

  return (
    <div>
      {cartProducts.map((product) => {
        const isSelected = selectedProductId === product.productId;
        return (
          <div
            key={product.productId}
            className={`flex items-start justify-between py-4 border-b cursor-pointer transition-all ${
              isSelected ? "border-black shadow-md" : "border-gray-200"
            }`}
          >
            {/* Left Side: Image + Details */}
            <div className='flex items-start'>
              <img
                src={product.image}
                alt={product.name}
                className={`w-20 h-24 object-cover mr-4 rounded transition-all ${
                  isSelected ? "border-2 border-black" : ""
                }`}
                onClick={() => handleSelectProduct(product.productId)}
              />
              <div>
                <h3 className='font-medium'>{product.name}</h3>
                <p className='text-sm text-gray-500'>
                  Size: {product.size} | Color: {product.color}
                </p>
                {/* Quantity controls */}
                <div className='flex items-center mt-2'>
                  <button
                    className='border rounded px-2 py-1 text-xl font-medium'
                    onClick={() => handleQuantityChange(product.productId, -1)}
                  >
                    -
                  </button>
                  <span className='mx-4'>{product.quantity}</span>
                  <button
                    className='border rounded px-2 py-1 text-xl font-medium'
                    onClick={() => handleQuantityChange(product.productId, 1)}
                  >
                    +
                  </button>
                </div>
              </div>
            </div>

            {/* Right Side: Price + Delete */}
            <div className='flex flex-col items-end'>
              <p className='font-medium'>
                ₹{(product.price * product.quantity).toLocaleString()}
              </p>
              <button
                className='text-red-500 mt-2 hover:text-red-700'
                onClick={() => handleDelete(product.productId)}
              >
                <RiDeleteBin3Line size={20} />
              </button>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default CartContents;
