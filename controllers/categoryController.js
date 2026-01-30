import Category from "../models/category.js";

const createCategory = async (req, res, next) => {
  try {
    const { uuid, name, imageUrl } = req.body;
    const newCategory = new Category({ uuid, name, imageUrl });
    await newCategory.save();
    return res.status(200).json({
      msg: "Catergory Created Successfully!",
    });
  } catch (error) {
    console.log(error.message);
    return next([500, error.message]);
  }
};

const getCategories = async (req, res, next) => {
  try {
    const categories = await Category.find();
    res.json({ msg: "Categories retrieved successfully.", categories });
  } catch (error) {
    console.log(error.message);
    return next([500, error.message]);
  }
};
const getCategoryById = async (req, res, next) => {};
const updateCategory = async (req, res, next) => {
  try {
    const categoryId = req.params.id;
    const { name, imageUrl } = req.body;
    const updatedCategory = await Category.findByIdAndUpdate(
      categoryId,
      { name, imageUrl },
      { new: true },
    );
    if (!updatedCategory) {
      return next([404, "Category Not Found"]);
    }
    return res.status(200).json({
      msg: "Catergory Updated Successfully!",
    });
  } catch (error) {
    console.log(error.message);
    return next([500, error.message]);
  }
};
const deleteCategory = async (req, res, next) => {};

export {
  getCategories,
  getCategoryById,
  createCategory,
  updateCategory,
  deleteCategory,
};
