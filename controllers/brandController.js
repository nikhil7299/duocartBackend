import Brand from "../models/brand.js";

const createBrand = async (req, res, next) => {
  try {
    const { uuid, name, subCategoryId, imageUrl } = req.body;
    const brand = new Brand({
      uuid,
      name,
      imageUrl,
      subCategoryIdOrData: subCategoryId,
    });
    await brand.save();

    return res.status(200).json({
      msg: "Brand Created Successfully!",
    });
  } catch (error) {
    return next([500, error.message]);
  }
};

const getBrands = async (req, res, next) => {
  try {
    const brands = await Brand.find()
      .populate("subCategoryIdOrData")
      .sort({ subCategoryIdOrData: 1 });
    res.json({
      msg: "Brands retrieved successfully.",
      brands,
    });
  } catch (error) {
    return next([500, error.message]);
  }
};

const getBrandsBySubCategoryId = async (req, res, next) => {
  try {
    const subCategoryId = req.params.id;
    const brands = await Brand.find({ subCategoryIdOrData: subCategoryId })
      .populate("subCategoryIdOrData")
      .sort({ subCategoryIdOrData: 1 });
    res.json({ brands });
  } catch (error) {
    return next([500, error.message]);
  }
};

const updateBrand = async (req, res, next) => {
  try {
    const brandId = req.params.id;
    const { name, imageUrl, subCategoryId } = req.body;
    const updatedBrand = await Brand.findByIdAndUpdate(
      brandId,
      { name, imageUrl, subCategoryIdOrData: subCategoryId },
      { new: true },
    );
    if (!updatedBrand) {
      return next([404, "Brand Not Found"]);
    }
    res.json({ msg: "Brand updated successfully." });
  } catch (error) {
    return next([500, error.message]);
  }
};

export { createBrand, getBrands, updateBrand, getBrandsBySubCategoryId };
