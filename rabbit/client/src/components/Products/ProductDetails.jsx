



 import { useEffect, useState } from "react";
import { toast } from "sonner";
import ProductGrid from "./ProductGrid";

const selectedProduct = {
  name: "Jackets",
  price: 1200,
  originPrice: 1500,
  description: "This classic unisex sweatshirt is designed for comfort and style.",
  brand: "Royale Homme",
  material: "Wool",
  sizes: ["S", "M", "L", "XL"],
  colors: ["Black", "Gray"],
  images: [
    {
      url: "https://cdn.shopify.com/s/files/1/0419/1525/products/1024x1024-Moto-Black-020122-1_1200x1200_crop_center.jpg?v=1643761841",
      altText: "Jackets",
    },
    {
      url: "https://www.brandedgirls.com/wp-content/uploads/2017/03/Cockpit-USA.jpg",
      altText: "Jackets",
    },
  ],
};

 const similarProduct = [
  {
    _id:1,
    name:"Product 1",
    price:1000,
    images:[{url :"https://cdnd.lystit.com/photos/0140-2014/03/09/ralph-lauren-black-polo-pima-soft-touch-classic-fit-polo-shirt-polo-shirts-product-1-18287236-0-071530011-normal.jpeg"}]
  },
  {
    _id:2,
    name:"Product 2",
    price:700,
    images:[{url :"https://i.pinimg.com/originals/0c/88/92/0c8892e1f3d64956ae786ab97612d92a.jpg"}]
  },
  {
    _id:3,
    name:"Product 3",
    price:700,
    images:[{url :"https://i.pinimg.com/736x/8b/49/32/8b49326b596ed5e9463e92e4e6adfdba.jpg"}]
  },
  {
    _id:4,
    name:"Product 4",
    price:700,
    images:[{url :"https://www.thefashionisto.com/wp-content/uploads/2023/05/River-Phoenix-80s-Fashion-Men.jpg"}]
  },

 ]

const ProductDetails = () => {
  const [mainImage, setMainImage] = useState("");
  const [selectedSize, setSelectedSize] = useState("");
  const [selectedColor, setSelectedColor] = useState("");
  const [quantity, setQuantity] = useState(1);
  const [isButtonDisable, setIsButtonDisable] = useState(false);

  useEffect(() => {
    if (selectedProduct?.images?.length > 0) {
      setMainImage(selectedProduct.images[0].url);
    }
  }, []);

  const handleQuantityChange = (action) => {
    if (action === "plus") setQuantity((prev) => prev + 1);
    if (action === "minus" && quantity > 1) setQuantity((prev) => prev - 1);
  };

  const handleAddToCart = () => {
    if (!selectedSize || !selectedColor) {
      toast.error("Please select a size and color before adding to cart.", {
        duration: 1000,
      });
      return;
    }

    setIsButtonDisable(true);

    setTimeout(() => {
      toast.success("✅ Product added to cart!", { duration: 1000 });
      setIsButtonDisable(false);
    }, 500);
  };

  return (
    <div className="p-6">
      <div className="max-w-6xl mx-auto bg-white p-8 rounded-lg">
        <div className="flex flex-col md:flex-row md:items-start md:space-x-10">
          {/* Left Thumbnails for md+ */}
          <div className="hidden md:flex flex-col space-y-4 mr-6">
            {selectedProduct.images.map((image, index) => (
              <img
                key={index}
                src={image.url}
                alt={image.altText || `Thumbnail ${index}`}
                className={`h-20 w-20 object-cover rounded-lg cursor-pointer border transition 
                  ${mainImage === image.url ? "border-2 border-black" : "border-gray-300"}`}
                onClick={() => setMainImage(image.url)}
              />
            ))}
          </div>

          {/* Main Image */}
          <div className="md:w-1/2">
            <img
              src={mainImage}
              alt="Main Product"
              className="w-full h-[500px] md:h-[600px] object-cover rounded-lg"
            />
            {/* Mobile thumbnails below the image */}
            <div className="md:hidden flex overflow-x-auto space-x-4 mt-4">
              {selectedProduct.images.map((image, index) => (
                <img
                  key={index}
                  src={image.url}
                  alt={image.altText || `Thumbnail ${index}`}
                  className={`h-20 w-20 object-cover rounded-lg cursor-pointer border transition 
                  ${mainImage === image.url ? "border-2 border-black" : "border-gray-300"}`}
                  onClick={() => setMainImage(image.url)}
                />
              ))}
            </div>
          </div>

          {/* Right Side Product Info */}
          <div className="flex-1 md:ml-10 mt-6 md:mt-0 max-h-[600px] overflow-y-auto">
            <h1 className="text-2xl md:text-3xl font-semibold mb-2">
              {selectedProduct.name}
            </h1>
            <p className="text-lg text-gray-600 mb-1 line-through">
              {selectedProduct.originPrice && `$${selectedProduct.originPrice}`}
            </p>
            <p className="text-xl text-gray-800 mb-2">${selectedProduct.price}</p>
            <p className="text-gray-600 mb-4">{selectedProduct.description}</p>

            {/* Colors */}
            <div className="mb-4">
              <p className="text-gray-700">Color:</p>
              <div className="flex gap-2 mt-2">
                {selectedProduct.colors.map((color) => (
                  <button
                    key={color}
                    onClick={() => setSelectedColor(color)}
                    className={`w-10 h-10 rounded-full cursor-pointer transition 
                      ${selectedColor === color
                        ? "ring-2 ring-black scale-110 shadow-md"
                        : "border border-gray-300 hover:border-black"}`}
                    style={{ backgroundColor: color.toLowerCase() }}
                  ></button>
                ))}
              </div>
            </div>

            {/* Sizes */}
            <div className="mb-4">
              <p className="text-gray-700">Size:</p>
              <div className="flex gap-2 mt-2">
                {selectedProduct.sizes.map((size) => (
                  <button
                    key={size}
                    onClick={() => setSelectedSize(size)}
                    className={`px-4 py-2 rounded-lg border text-sm font-medium transition
                      ${selectedSize === size
                        ? "bg-black text-white border-black scale-105 shadow-md"
                        : "bg-white text-gray-700 border-gray-300 hover:border-black hover:bg-gray-100"}`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>

            {/* Quantity */}
            <div className="flex items-center space-x-4 mt-2 mb-4">
              <button
                onClick={() => handleQuantityChange("minus")}
                className="px-3 py-2 bg-gray-200 rounded-lg text-lg font-semibold text-gray-800 hover:bg-gray-300 active:scale-95 shadow transition"
              >
                -
              </button>
              <span className="text-lg font-medium">{quantity}</span>
              <button
                onClick={() => handleQuantityChange("plus")}
                className="px-3 py-2 bg-gray-200 rounded-lg text-lg font-semibold text-gray-800 hover:bg-gray-300 active:scale-95 shadow transition"
              >
                +
              </button>
            </div>

            {/* ADD TO CART BUTTON */}
            <button
              onClick={handleAddToCart}
              disabled={isButtonDisable}
              className={`bg-black text-white py-2 px-6 rounded w-full mb-4
                ${isButtonDisable ? "cursor-not-allowed" : "hover:bg-gray-900"}`}
            >
              {isButtonDisable ? "Adding..." : "ADD TO CART"}
            </button>

            <div className="mt-6 text-gray-700">
              <h3 className="text-xl font-bold mb-4">Characteristics:</h3>
              <table className="w-full text-left text-sm text-gray-600">
                <tbody>
                  <tr>
                    <td className="py-1">Brand</td>
                    <td className="py-1">{selectedProduct.brand}</td>
                  </tr>
                  <tr>
                    <td className="py-1">Material</td>
                    <td className="py-1">{selectedProduct.material}</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Related Products */}
        <div className="mt-20">
          <h2 className="text-2xl text-center font-medium mb-4">
            You May Also Like
          </h2>
          <ProductGrid  products={similarProduct}/>
        </div>
      </div>
    </div>
  );
};

export default ProductDetails;

