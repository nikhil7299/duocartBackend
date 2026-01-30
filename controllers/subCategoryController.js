import SubCategory from "../models/subCategory.js";

const createSubCategory = async (req, res, next) => {
  try {
    const { uuid, name, categoryId, imageUrl } = req.body;
    const subCategory = new SubCategory({
      uuid,
      name,
      imageUrl,
      categoryIdOrData: categoryId,
    });
    await subCategory.save();

    return res.status(200).json({
      msg: "SubCatergory Created Successfully!",
    });
  } catch (error) {
    console.log(error.message);
    return next([500, error.message]);
  }
};

const getSubCategories = async (req, res, next) => {
  try {
    const subCategories = await SubCategory.find()
      .populate("categoryIdOrData")
      .sort({ categoryIdOrData: 1 });
    if (!subCategories || subCategories.length === 0) {
      return res.status(404);
    }
    return res.json({ subCategories });
  } catch (error) {
    return next([500, error.message]);
  }
};
const getSubCategoriesByCategoryId = async (req, res, next) => {
  try {
    const categoryId = req.params.id;
    const subCategories = await SubCategory.find({
      categoryIdOrData: categoryId,
    })
      .populate("categoryIdOrData")
      .sort({ categoryIdOrData: 1 });
    // if (!subCategories || subCategories.length === 0) {
    //   return res.status(404).json({});
    // }
    return res.json({ subCategories });
  } catch (error) {
    console.log(error.message);
    return next([500, error.message]);
  }
};

const updateSubCategory = async (req, res, next) => {
  try {
    const subCategoryID = req.params.id;
    const { name, categoryId, imageUrl } = req.body;

    const updatedSubCategory = await SubCategory.findByIdAndUpdate(
      subCategoryID,
      { name, imageUrl, categoryIdOrData: categoryId },
      { new: true },
    );
    if (!updatedSubCategory) {
      return next([404, "Sub Category Not Found"]);
    }
    res.json({ msg: "Sub Category updated successfully." });
  } catch (error) {
    return next([500, error.message]);
  }
};

export {
  createSubCategory,
  getSubCategories,
  getSubCategoriesByCategoryId,
  updateSubCategory,
};
