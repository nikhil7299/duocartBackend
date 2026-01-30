import Product from "../models/product.js";

const getProducts = async (req, res, next) => {
  try {
    const products = await Product.find();
    res.json({
      msg: "Products retrieved successfully.",
      products,
    });
  } catch (error) {
    return next([500, error.message]);
  }
};

const createProduct = async (req, res, next) => {
  try {
    const productBody = req.body;
    const product = new Product(productBody);
    await product.save();
    return res.status(200).json({
      msg: "Product Created Successfully!",
    });
  } catch (error) {
    console.log(error);
    return next([500, error.message]);
  }
};

export { createProduct, getProducts };
