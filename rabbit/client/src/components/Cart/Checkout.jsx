import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const cart = {
  product: [
    {
      name: "T-shirt",
      size: "M",
      color: "Black",
      quantity: 1,
      price: 500,
      image: "https://picsum.photos/200?random=1",
    },
    {
      name: "Jeans",
      size: "L",
      color: "Gray",
      quantity: 1,
      price: 800,
      image: "https://picsum.photos/200?random=2",
    },
  ],
};

// Calculate total dynamically
const totalPrice = cart.product.reduce(
  (acc, item) => acc + item.price * item.quantity,
  0
);

const Checkout = () => {
  const navigate = useNavigate();
  const [checkoutId, setCheckoutId] = useState(null);
  const [shippingAddress, setShippingAddress] = useState({
    firstName: "",
    lastName: "",
    address: "",
    city: "",
    postalCode: "",
    country: "",
    phone: "",
  });

  // Load Razorpay script
  const loadRazorpayScript = () => {
    return new Promise((resolve) => {
      if (document.getElementById("razorpay-script")) return resolve(true);
      const script = document.createElement("script");
      script.id = "razorpay-script";
      script.src = "https://checkout.razorpay.com/v1/checkout.js";
      script.onload = () => resolve(true);
      script.onerror = () => resolve(false);
      document.body.appendChild(script);
    });
  };

  // Create checkout (simulate backend)
  const handleCreateCheckout = (e) => {
    e.preventDefault();
    setCheckoutId("temp_checkout_id");
  };

  // Razorpay Payment
  const handleRazorpayPayment = async () => {
    const res = await loadRazorpayScript();
    if (!res) {
      alert("Failed to load Razorpay SDK. Check your connection.");
      return;
    }

    const options = {
      key: "rzp_test_Q2R8yPk3O6GHhU", // replace with your test key
      amount: totalPrice * 100,
      currency: "INR",
      name: "My Store",
      description: "Order Payment",
      handler: function (response) {
        alert("Payment successful! Payment ID: " + response.razorpay_payment_id);
        // ✅ Navigate to Order Confirmation
        navigate("/order-confirmation", {
          state: {
            paymentId: response.razorpay_payment_id,
            orderAmount: totalPrice,
            shipping: shippingAddress,
          },
        });
      },
      prefill: {
        name: `${shippingAddress.firstName} ${shippingAddress.lastName}`,
        email: "user@example.com",
        contact: shippingAddress.phone,
      },
      notes: { address: shippingAddress.address },
      theme: { color: "#000000" },
      modal: { ondismiss: () => alert("Payment popup closed. Please try again.") },
    };

    const paymentObject = new window.Razorpay(options);
    paymentObject.open();
  };

  return (
    <div className="max-w-7xl mx-auto py-10 px-6">
      <h2 className="text-3xl font-semibold mb-8 text-center">Checkout</h2>
      <div className="flex flex-col lg:flex-row gap-10">
        {/* Left Section - Form */}
        <div className="lg:w-2/3 bg-white rounded-lg p-6 shadow-md">
          <form onSubmit={handleCreateCheckout}>
            <h3 className="text-xl mb-4 font-medium">Contact Details</h3>
            <div className="mb-4">
              <label className="block text-gray-700 mb-1">Email</label>
              <input
                type="email"
                value={"user@example.com"}
                className="w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:border-black"
                disabled
              />
            </div>

            <h3 className="text-xl mb-4 font-medium">Delivery</h3>

            {/* First & Last Name Side by Side */}
            <div className="mb-4 grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-gray-700 mb-1">First Name</label>
                <input
                  type="text"
                  value={shippingAddress.firstName}
                  onChange={(e) =>
                    setShippingAddress({ ...shippingAddress, firstName: e.target.value })
                  }
                  className="w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:border-black"
                  placeholder="John"
                  required
                />
              </div>

              <div>
                <label className="block text-gray-700 mb-1">Last Name</label>
                <input
                  type="text"
                  value={shippingAddress.lastName}
                  onChange={(e) =>
                    setShippingAddress({ ...shippingAddress, lastName: e.target.value })
                  }
                  className="w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:border-black"
                  placeholder="Doe"
                  required
                />
              </div>
            </div>

            <div className="mb-4">
              <label className="block text-gray-700 mb-1">Address</label>
              <input
                type="text"
                value={shippingAddress.address}
                onChange={(e) =>
                  setShippingAddress({ ...shippingAddress, address: e.target.value })
                }
                className="w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:border-black"
                placeholder="123 Main St"
                required
              />
            </div>

            <div className="mb-4 grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-gray-700 mb-1">City</label>
                <input
                  type="text"
                  value={shippingAddress.city}
                  onChange={(e) =>
                    setShippingAddress({ ...shippingAddress, city: e.target.value })
                  }
                  className="w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:border-black"
                  placeholder="Mumbai"
                  required
                />
              </div>

              <div>
                <label className="block text-gray-700 mb-1">Postal Code</label>
                <input
                  type="text"
                  value={shippingAddress.postalCode}
                  onChange={(e) =>
                    setShippingAddress({ ...shippingAddress, postalCode: e.target.value })
                  }
                  className="w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:border-black"
                  placeholder="400001"
                  required
                />
              </div>
            </div>

            <div className="mb-4">
              <label className="block text-gray-700 mb-1">Country</label>
              <input
                type="text"
                value={shippingAddress.country}
                onChange={(e) =>
                  setShippingAddress({ ...shippingAddress, country: e.target.value })
                }
                className="w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:border-black"
                placeholder="India"
                required
              />
            </div>

            <div className="mb-4">
              <label className="block text-gray-700 mb-1">Phone</label>
              <input
                type="text"
                value={shippingAddress.phone}
                onChange={(e) =>
                  setShippingAddress({ ...shippingAddress, phone: e.target.value })
                }
                className="w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:border-black"
                placeholder="+91 9876543210"
                required
              />
            </div>

            <div className="mt-6">
              {!checkoutId ? (
                <button
                  type="submit"
                  className="w-full bg-black text-white py-3 rounded hover:bg-gray-900 transition"
                >
                  Continue to Payment
                </button>
              ) : (
                <div>
                  <h3 className="text-lg mb-4 font-medium">Pay with Razorpay</h3>
                  <button
                    type="button"
                    onClick={handleRazorpayPayment}
                    className="w-full bg-green-600 text-white py-3 rounded hover:bg-green-700 transition"
                  >
                    Pay ₹{totalPrice}
                  </button>
                </div>
              )}
            </div>
          </form>
        </div>

        {/* Right Section - Order Summary */}
       <div className="lg:w-1/3 bg-gray-50 rounded-lg p-6 shadow-md lg:self-start sticky top-20">
  <h3 className="text-xl mb-6 font-medium">Order Summary</h3>

  {cart.product.map((item, index) => (
    <div key={index} className="flex items-center justify-between mb-4">
      <div className="flex items-center space-x-4">
        <img
          src={item.image}
          alt={item.name}
          className="w-16 h-16 object-cover rounded"
        />
        <div>
          <p className="font-medium">{item.name}</p>
          <p className="text-gray-500 text-sm">
            {item.size}, {item.color}
          </p>
        </div>
      </div>
      <p className="font-medium">${item.price}</p>
    </div>
  ))}

  {/* Subtotal */}
  <div className="flex justify-between text-gray-700 font-medium mb-2">
    <span>Subtotal</span>
    <span>${totalPrice}</span>
  </div>

  {/* Shipping */}
  <div className="flex justify-between text-gray-700 font-medium mb-2">
    <span>Shipping</span>
    <span>Free</span>
  </div>

  <hr className="my-4" />

  {/* Total */}
  <div className="flex justify-between font-bold text-lg">
    <span>Total</span>
    <span>${totalPrice}</span>
  </div>
</div>

      </div>
    </div>
  );
};

export default Checkout;
