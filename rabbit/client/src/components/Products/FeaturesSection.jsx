
 import React from "react";
import { HiShoppingBag, HiTruck, HiShieldCheck } from "react-icons/hi";

const FeaturesSection = () => {
  return (
    <>
      <section className="py-16 px-4 bg-white">
        <div className="container mx-auto grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
          {/* Feature 1 */}
          <div className="flex flex-col items-center">
            <div className="p-4 bg-green-100 rounded-full mb-4">
              <HiShoppingBag className="text-4xl text-green-600" />
            </div>
            <h4 className="text-lg font-semibold mb-2 ">Wide Range of Products</h4>
            <p className="text-gray-600">Shop from thousands of categories with top-quality items.</p>
          </div>

          {/* Feature 2 */}
          <div className="flex flex-col items-center">
            <div className="p-4 bg-green-100 rounded-full mb-4">
              <HiTruck className="text-4xl text-green-600" />
            </div>
            <h3 className="text-lg font-semibold mb-2">Fast & Free Delivery</h3>
            <p className="text-gray-600">Enjoy quick delivery right at your doorstep without extra charges.</p>
          </div>

          {/* Feature 3 */}
          <div className="flex flex-col items-center">
            <div className="p-4 bg-green-100 rounded-full mb-4">
              <HiShieldCheck className="text-4xl text-green-600" />
            </div>
            <h3 className="text-lg font-semibold mb-2">Secure Payments</h3>
            <p className="text-gray-600">Your transactions are safe with industry-standard security.</p>
          </div>
        </div>
      </section>
    </>
  );
};

export default FeaturesSection;
