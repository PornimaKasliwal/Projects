// // import { useEffect, useState } from "react";
// // import { useSearchParams } from "react-router-dom";

// // const FilterSidebar = () => {
// //   const [searchParams] = useSearchParams();
// //   const [filters, setFilters] = useState({
// //     category: "",
// //     gender: "",
// //     color: "",
// //     size: [],
// //     material: [],
// //     brand: [],
// //     minPrice: 0,
// //     maxPrice: 100,
// //   });

// //   const [priceRange, setPriceRange] = useState([0, 100]);

// //   const categories = ["Top Wear", "Bottom Wear"];
// //   const colors = [
// //     "Red", "Blue", "Black", "Purple", "Green",
// //     "Yellow", "Gray", "White", "Pink", "Beige", "Navy",
// //   ];
// //   const sizes = ["XS", "S", "M", "L", "XL", "XXL"];
// //   const materials = [
// //     "Cotton", "Wool", "Denim", "Polyester",
// //     "Silk", "Linen", "Viscose", "Fleece",
// //   ];
// //   const brands = [
// //     "Urban Threads", "Modern Fit", "Street Style",
// //     "Beach Breeze", "Fashionista", "ChicStyle",
// //   ];
// //   const gender = ["Men", "Women"];

// //   useEffect(() => {
// //     const params = Object.fromEntries([...searchParams]);
// //     setFilters({
// //       category: params.category || "",
// //       gender: params.gender || "",
// //       color: params.color || "",
// //       size: params.size ? params.size.split(",") : [],
// //       material: params.material ? params.material.split(",") : [],
// //       brand: params.brand ? params.brand.split(",") : [],
// //       minPrice: params.minPrice || 0,
// //       maxPrice: params.maxPrice || 100,
// //     });
// //     setPriceRange([0, params.maxPrice || 100]);
// //   }, [searchParams]);

// //   const handleFilterChange = (e) =>{
// //     const {name, value, checked, type}= e.target;
// //     console.log(name, value,checked, type);
    
// //   }

// //   return (
// //     <div className="p-4 overflow-y-auto h-full">
// //       <h3 className="text-xl font-medium text-gray-800 mb-4">Filter</h3>

// //       {/* Category Filter */}
// //       <div className="mb-6">
// //         <label className="block text-gray-600 font-medium mb-2">Category</label>
// //         {categories.map((category) => (
// //           <div key={category} className="flex items-center mb-1">
// //             <input
// //               type="radio"
// //               name="category"
// //               value={category}
// //               onChange={handleFilterChange}
// //               className="mr-2 h-4 w-4 text-blue-500 focus:ring-blue-400 border-gray-300"
// //             />
// //             <span className="text-gray-700">{category}</span>
// //           </div>
// //         ))}
// //       </div>

// //       {/* Gender Filter */}
// //       <div className="mb-6">
// //         <label className="block text-gray-600 font-medium mb-2">Gender</label>
// //         {gender.map((gender) => (
// //           <div key={gender} className="flex items-center mb-1">
// //             <input
// //               type="radio"
// //               name="gender"
// //               value={gender}
// //               onChange={handleFilterChange}
// //               className="mr-2 h-4 w-4 text-blue-500 focus:ring-blue-400 border-gray-300"
// //             />
// //             <span className="text-gray-700">{gender}</span>
// //           </div>
// //         ))}
// //       </div>

// //       {/* Color Filter */}
// //       <div className="mb-6">
// //         <label className="block text-gray-600 font-medium mb-2">Color</label>
// //         <div className="flex flex-wrap gap-2">
// //           {colors.map((color) => (
// //             <button
// //               key={color}
// //               name="color"
// //               value={color}
// //               onChange={handleFilterChange}
// //               className="w-8 h-8 rounded-full border border-gray-300 cursor-pointer transition hover:scale-105"
// //               style={{ backgroundColor: color.toLowerCase() }}
// //             ></button>
// //           ))}
// //         </div>
// //       </div>

// //       {/* Size Filter */}
// //       <div className="mb-6">
// //         <label className="block text-gray-600 font-medium mb-3">Size</label>
// //         {sizes.map((size) => (
// //           <div key={size} className="flex items-center mb-1">
// //             <input
// //               type="checkbox"
// //               name="size"
// //               value={size}
// //               onChange={handleFilterChange}
// //               className="mr-2 h-4 w-4 text-blue-500 focus:ring-blue-400 border-gray-300"
// //             />
// //             <span className="text-gray-700">{size}</span>
// //           </div>
// //         ))}
// //       </div>

// //       {/* Material Filter */}
// //       <div className="mb-6">
// //         <label className="block text-gray-600 font-medium mb-3">Material</label>
// //         {materials.map((material) => (
// //           <div key={material} className="flex items-center mb-1">
// //             <input
// //               type="checkbox"
// //               name="material"
// //               value={material}
// //               onChange={handleFilterChange}
// //               className="mr-2 h-4 w-4 text-blue-500 focus:ring-blue-400 border-gray-300"
// //             />
// //             <span className="text-gray-700">{material}</span>
// //           </div>
// //         ))}
// //       </div>

// //       {/* Brand Filter */}
// //       <div className="mb-6">
// //         <label className="block text-gray-600 font-medium mb-3">Brand</label>
// //         {brands.map((brand) => (
// //           <div key={brand} className="flex items-center mb-1">
// //             <input
// //               type="checkbox"
// //               name="brand"
// //               value={brand}
// //               onChange={handleFilterChange}
// //               className="mr-2 h-4 w-4 text-blue-500 focus:ring-blue-400 border-gray-300"
// //             />
// //             <span className="text-gray-700">{brand}</span>
// //           </div>
// //         ))}
// //       </div>

// //       {/* Price Range Filter */}
// //       <div className="mb-6">
// //         <label className="block text-gray-600 font-medium mb-3">Price Range</label>
// //         <input
// //           type="range"
// //           min="0"
// //           max="100"
// //           value={priceRange[1]}
// //           onChange={(e) => setPriceRange([0, e.target.value])}
// //           className="w-full accent-blue-500"
// //         />
// //         <div className="flex justify-between text-sm text-gray-600 mt-1">
// //           <span>₹{priceRange[0]}</span>
// //           <span>₹{priceRange[1]}</span>
// //         </div>
// //       </div>
// //     </div>
// //   );
// // };

// // export default FilterSidebar;


//  import { useEffect, useState } from "react";
// import { useSearchParams } from "react-router-dom";

// const FilterSidebar = () => {
//   const [searchParams] = useSearchParams();
//   const [filters, setFilters] = useState({
//     category: "",
//     gender: "",
//     color: "",
//     size: [],
//     material: [],
//     brand: [],
//     minPrice: 0,
//     maxPrice: 100,
//   });

//   const [priceRange, setPriceRange] = useState([0, 100]);

//   const categories = ["Top Wear", "Bottom Wear"];
//   const colors = [
//     "Red", "Blue", "Black", "Purple", "Green",
//     "Yellow", "Gray", "White", "Pink", "Beige", "Navy",
//   ];
//   const sizes = ["XS", "S", "M", "L", "XL", "XXL"];
//   const materials = [
//     "Cotton", "Wool", "Denim", "Polyester",
//     "Silk", "Linen", "Viscose", "Fleece",
//   ];
//   const brands = [
//     "Urban Threads", "Modern Fit", "Street Style",
//     "Beach Breeze", "Fashionista", "ChicStyle",
//   ];
//   const genders = ["Men", "Women"];

//   useEffect(() => {
//     const params = Object.fromEntries([...searchParams]);
//     setFilters({
//       category: params.category || "",
//       gender: params.gender || "",
//       color: params.color || "",
//       size: params.size ? params.size.split(",") : [],
//       material: params.material ? params.material.split(",") : [],
//       brand: params.brand ? params.brand.split(",") : [],
//       minPrice: params.minPrice || 0,
//       maxPrice: params.maxPrice || 100,
//     });
//     setPriceRange([0, params.maxPrice || 100]);
//   }, [searchParams]);

// const handleFilterChange = (e) => {
//   const { name, value, checked, type } = e.target;
//   let newFilter = { ...filters };

//   if (type === "checkbox") {
//     if (checked) {
//       newFilter[name] = [...(newFilter[name] || []), value];
//     } else {
//       newFilter[name] = newFilter[name].filter((item) => item !== value);
//     }
//   } else {
//     newFilter[name] = value;
//   }

//   setFilters(newFilter);
//   console.log(newFilter);
// };

   

//   return (
//     <div className="p-4 overflow-y-auto h-full">
//       <h3 className="text-xl font-medium text-gray-800 mb-4">Filter</h3>

//       {/* Category Filter */}
//       <div className="mb-6">
//         <label className="block text-gray-600 font-medium mb-2">Category</label>
//         {categories.map((category) => (
//           <div key={category} className="flex items-center mb-1">
//             <input
//               type="radio"
//               name="category"
//               value={category}
//               checked={filters.category === category}
//               onChange={handleFilterChange}
//               className="mr-2 h-4 w-4 text-blue-500 focus:ring-blue-400 border-gray-300"
//             />
//             <span className="text-gray-700">{category}</span>
//           </div>
//         ))}
//       </div>

//       {/* Gender Filter */}
//       <div className="mb-6">
//         <label className="block text-gray-600 font-medium mb-2">Gender</label>
//         {genders.map((g) => (
//           <div key={g} className="flex items-center mb-1">
//             <input
//               type="radio"
//               name="gender"
//               value={g}
//               checked={filters.gender === g}
//               onChange={handleFilterChange}
//               className="mr-2 h-4 w-4 text-blue-500 focus:ring-blue-400 border-gray-300"
//             />
//             <span className="text-gray-700">{g}</span>
//           </div>
//         ))}
//       </div>

//       {/* Color Filter */}
//       <div className="mb-6">
//         <label className="block text-gray-600 font-medium mb-2">Color</label>
//         <div className="flex flex-wrap gap-2">
//           {colors.map((color) => (
//             <button
//               key={color}
//               type="button"
//               onClick={() => handleColorChange(color)}
//               className={`w-8 h-8 rounded-full border cursor-pointer transition hover:scale-105 ${
//                 filters.color === color ? "ring-2 ring-blue-500" : ""
//               }`}
//               style={{ backgroundColor: color.toLowerCase() }}
//             ></button>
//           ))}
//         </div>
//       </div>

//       {/* Size Filter */}
//       <div className="mb-6">
//         <label className="block text-gray-600 font-medium mb-3">Size</label>
//         {sizes.map((size) => (
//           <div key={size} className="flex items-center mb-1">
//             <input
//               type="checkbox"
//               name="size"
//               value={size}
//               checked={filters.size.includes(size)}
//               onChange={handleFilterChange}
//               className="mr-2 h-4 w-4 text-blue-500 focus:ring-blue-400 border-gray-300"
//             />
//             <span className="text-gray-700">{size}</span>
//           </div>
//         ))}
//       </div>

//       {/* Material Filter */}
//       <div className="mb-6">
//         <label className="block text-gray-600 font-medium mb-3">Material</label>
//         {materials.map((material) => (
//           <div key={material} className="flex items-center mb-1">
//             <input
//               type="checkbox"
//               name="material"
//               value={material}
//               checked={filters.material.includes(material)}
//               onChange={handleFilterChange}
//               className="mr-2 h-4 w-4 text-blue-500 focus:ring-blue-400 border-gray-300"
//             />
//             <span className="text-gray-700">{material}</span>
//           </div>
//         ))}
//       </div>

//       {/* Brand Filter */}
//       <div className="mb-6">
//         <label className="block text-gray-600 font-medium mb-3">Brand</label>
//         {brands.map((brand) => (
//           <div key={brand} className="flex items-center mb-1">
//             <input
//               type="checkbox"
//               name="brand"
//               value={brand}
//               checked={filters.brand.includes(brand)}
//               onChange={handleFilterChange}
//               className="mr-2 h-4 w-4 text-blue-500 focus:ring-blue-400 border-gray-300"
//             />
//             <span className="text-gray-700">{brand}</span>
//           </div>
//         ))}
//       </div>

//       {/* Price Range Filter */}
//       <div className="mb-6">
//         <label className="block text-gray-600 font-medium mb-3">
//           Price Range
//         </label>
//         <input
//           type="range"
//           min="0"
//           max="100"
//           value={priceRange[1]}
//           onChange={(e) => {
//             setPriceRange([0, e.target.value]);
//             setFilters((prev) => ({ ...prev, maxPrice: e.target.value }));
//           }}
//           className="w-full accent-blue-500"
//         />
//         <div className="flex justify-between text-sm text-gray-600 mt-1">
//           <span>₹{priceRange[0]}</span>
//           <span>₹{priceRange[1]}</span>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default FilterSidebar;


 import { useEffect, useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";

const FilterSidebar = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const navigate = useNavigate()
  const [filters, setFilters] = useState({
    category: "",
    gender: "",
    color: "",
    size: [],
    material: [],
    brand: [],
    minPrice: 0,
    maxPrice: 100,
  });

  const [priceRange, setPriceRange] = useState([0, 100]);

  const categories = ["Top Wear", "Bottom Wear"];
  const colors = [
    "Red", "Blue", "Black", "Purple", "Green",
    "Yellow", "Gray", "White", "Pink", "Beige", "Navy",
  ];
  const sizes = ["XS", "S", "M", "L", "XL", "XXL"];
  const materials = [
    "Cotton", "Wool", "Denim", "Polyester",
    "Silk", "Linen", "Viscose", "Fleece",
  ];
  const brands = [
    "Urban Threads", "Modern Fit", "Street Style",
    "Beach Breeze", "Fashionista", "ChicStyle",
  ];
  const genders = ["Men", "Women"];

  useEffect(() => {
    const params = Object.fromEntries([...searchParams]);
    setFilters({
      category: params.category || "",
      gender: params.gender || "",
      color: params.color || "",
      size: params.size ? params.size.split(",") : [],
      material: params.material ? params.material.split(",") : [],
      brand: params.brand ? params.brand.split(",") : [],
      minPrice: Number(params.minPrice) || 0,
      maxPrice: Number(params.maxPrice) || 100,
    });
    setPriceRange([0, Number(params.maxPrice) || 100]);
  }, [searchParams]);

  const handleFilterChange = (e) => {
    const { name, value, checked, type } = e.target;
    let newFilter = { ...filters };

    if (type === "checkbox") {
      if (checked) {
        newFilter[name] = [...(newFilter[name] || []), value];
      } else {
        newFilter[name] = newFilter[name].filter((item) => item !== value);
      }
    } else {
      newFilter[name] = value;
    }

    setFilters(newFilter);
    updateURLParams(newFilter)
   
  };
  const updateURLParams = (newFilter) =>{
    const params = new URLSearchParams();
    // {category :"Top Wear", Size :["XS", "S"]} 
    Object.keys(newFilter).forEach((key) =>{
      if(Array.isArray(newFilter[key]) && newFilter[key].length >0){
        params.append(key,newFilter[key].join(",")) 
      }else if (newFilter[key]) {
        params.append(key,newFilter[key])
      }
    });
    setSearchParams(params);
    navigate(`?${params.toString()}`)
  };

  const handlePriceChange = (e) =>{
    const newPrice = e.target.value;
    setPriceRange([0,newPrice])
    const newFilters = {...filters, minPrice:0 , maxPrice:newPrice}
    setFilters(filters)
    updateURLParams(newFilters)
  }

  const handleColorChange = (color) => {
    setFilters((prev) => ({
      ...prev,
      color: prev.color === color ? "" : color, // toggle color
    }));
  };

  return (
    <div className="p-4 overflow-y-auto h-full">
      <h3 className="text-xl font-medium text-gray-800 mb-4">Filter</h3>

      {/* Category Filter */}
      <div className="mb-6">
        <label className="block text-gray-600 font-medium mb-2">Category</label>
        {categories.map((category) => (
          <div key={category} className="flex items-center mb-1">
           <input
             type="radio"
             name="category"
             value={category}
              checked={filters.category === category}
             onChange={handleFilterChange}
            className="mr-2 h-4 w-4 text-blue-500 focus:ring-blue-400 border-gray-300"
           />
            <span className="text-gray-700">{category}</span>
          </div>
        ))}
      </div>

      {/* Gender Filter */}
      <div className="mb-6">
        <label className="block text-gray-600 font-medium mb-2">Gender</label>
        {genders.map((gender) => (
          <div key={gender} className="flex items-center mb-1">
            <input
              type="radio"
              name="gender"
              value={gender}
               checked={filters.gender === gender}
              onChange={handleFilterChange}
              className="mr-2 h-4 w-4 text-blue-500 focus:ring-blue-400 border-gray-300"
            />
            <span className="text-gray-700">{gender}</span>
          </div>
        ))}
      </div>

      {/* Color Filter */}
      <div className="mb-6">
        <label className="block text-gray-600 font-medium mb-2">Color</label>
        <div className="flex flex-wrap gap-2">
          {colors.map((color) => (
            <button
              key={color}
              type="button"
              onClick={() => handleColorChange(color)}
              className={`w-8 h-8 rounded-full border cursor-pointer transition hover:scale-105 ${
                filters.color === color ? "ring-2 ring-blue-500" : ""
              }`}
              style={{ backgroundColor: color.toLowerCase() }}
            ></button>
          ))}
        </div>
      </div>

      {/* Size Filter */}
      <div className="mb-6">
        <label className="block text-gray-600 font-medium mb-3">Size</label>
        {sizes.map((size) => (
          <div key={size} className="flex items-center mb-1">
            <input
              type="checkbox"
              name="size"
              value={size}
              checked={filters.size.includes(size)}
              onChange={handleFilterChange}
              className="mr-2 h-4 w-4 text-blue-500 focus:ring-blue-400 border-gray-300"
            />
            <span className="text-gray-700">{size}</span>
          </div>
        ))}
      </div>

      {/* Material Filter */}
      <div className="mb-6">
        <label className="block text-gray-600 font-medium mb-3">Material</label>
        {materials.map((material) => (
          <div key={material} className="flex items-center mb-1">
            <input
              type="checkbox"
              name="material"
              value={material}
              checked={filters.material.includes(material)}
              onChange={handleFilterChange}
              className="mr-2 h-4 w-4 text-blue-500 focus:ring-blue-400 border-gray-300"
            />
            <span className="text-gray-700">{material}</span>
          </div>
        ))}
      </div>

      {/* Brand Filter */}
      <div className="mb-6">
        <label className="block text-gray-600 font-medium mb-3">Brand</label>
        {brands.map((brand) => (
          <div key={brand} className="flex items-center mb-1">
            <input
              type="checkbox"
              name="brand"
              value={brand}
              checked={filters.brand.includes(brand)}
              onChange={handleFilterChange}
              className="mr-2 h-4 w-4 text-blue-500 focus:ring-blue-400 border-gray-300"
            />
            <span className="text-gray-700">{brand}</span>
          </div>
        ))}
      </div>

      {/* Price Range Filter */}
      <div className="mb-6">
        <label className="block text-gray-600 font-medium mb-3">
          Price Range
        </label>
        <input
          type="range"
          min="0"
          max="100"
          value={priceRange[1]}
          onChange={handlePriceChange}
          className="w-full accent-blue-500"
        />
        <div className="flex justify-between  text-gray-600 mt-2">
          <span>${priceRange[0]}</span>
          <span>${priceRange[1]}</span>
        </div>
      </div>
    </div>
  );
};

export default FilterSidebar;
