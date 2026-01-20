// // const express = require("express");
// // const Product = require("../models/Product");
// // const { protect } = require("../middleware/authMiddleware");

// // const router = express.Router();

// // // @route   POST /api/products
// // // @desc    Create a new product
// // // @access  Private/Admin
// // router.post("/", protect, async (req, res) => {
// //   try {
// //     const {
// //       name,
// //       description,
// //       price,
// //       discountPrice,
// //       countInStock,
// //       category,
// //       brand,
// //       sizes,
// //       colors,
// //       collections,
// //       material,
// //       gender,
// //       images,
// //       isFeatured,
// //       isPublished,
// //       tags,
// //       dimensions,
// //       weight,
// //       sku,
// //     } = req.body;

// //     // ✅ Required fields validation
// //     if (!name || !price || !category || !sku) {
// //       return res
// //         .status(400)
// //         .json({ message: "Name, price, category and SKU are required" });
// //     }

// //     const product = new Product({
// //       name,
// //       description,
// //       price,
// //       discountPrice,
// //       countInStock,
// //       category,
// //       brand,
// //       sizes,
// //       colors,
// //       collections,
// //       material,
// //       gender,
// //       images,
// //       isFeatured,
// //       isPublished,
// //       tags,
// //       dimensions,
// //       weight,
// //       sku,
// //       createdBy: req.user._id, // ✅ must match Product schema
// //     });

// //     const createdProduct = await product.save();
// //     res.status(201).json(createdProduct);
// //   } catch (error) {
// //     console.error(error);
// //     res.status(500).json({ message: "Server Error" });
// //   }
// // });

// // module.exports = router;


const express = require("express");
const Product = require("../models/Product");
const { protect } = require("../middleware/authMiddleware");

const router = express.Router();

// @route   POST /api/products
// @desc    Create a new product
// @access  Private (any authenticated user)
router.post("/", protect, async (req, res) => {
  try {
    const {
      name,
      description,
      price,
      discountPrice,
      countInStock,
      category,
      brand,
      sizes,
      colors,
      collections,
      material,
      gender,
      images,
      isFeatured,
      isPublished,
      rating,
      numReviews,
      tags,
      dimensions,
      weight,
      sku,
    } = req.body;

    console.log(req.body)

    // Required fields check
    if (!name || !price || !category || !sku || !sizes || !colors || !images) {
      return res.status(400).json({
        message:
          "Missing required fields: name, price, SKU, category, sizes, colors, images",
      });
    }

    await Product.create({
      name,
      description,
      price,
      discountPrice,
      countInStock,
      category,
      brand,
      sizes,
      colors,
      collections,
      material,
      gender,
      images,
      isFeatured,
      isPublished,
      rating,
      numReviews,
      tags,
      dimensions,
      weight,
      sku,
      user: req.user._id,
    })

    // Create product
    // const product = new Product({
    //   name,
    //   description,
    //   price,
    //   discountPrice,
    //   countInStock,
    //   category,
    //   brand,
    //   sizes,
    //   colors,
    //   collections,
    //   material,
    //   gender,
    //   images,
    //   isFeatured,
    //   isPublished,
    //   rating,
    //   numReviews,
    //   tags,
    //   dimensions,
    //   weight,
    //   sku,
    //   user: req.user._id, // linked to the authenticated user
    // });

    // const createdProduct = await product.save();
    res.status(201).json({message:"Product added successfully"});
  } catch (error) {
    console.error("Product creation error:", error);
    res.status(500).json({ message: "Server Error" });
  }
});

module.exports = router;


