import VariantType from "../models/variantType.js";

const createVariantType = async (req, res, next) => {
  try {
    const { name, subCategoryId } = req.body;
    const variantType = new VariantType({
      name,
      subCategoryIdOrData: subCategoryId,
    });
    await variantType.save();
    return res.status(200).json({
      msg: "Variant Type Created Successfully!",
    });
  } catch (error) {
    return next([500, error.message]);
  }
};

const getVariantTypes = async (req, res, next) => {
  try {
    const variantTypes = await VariantType.find()
      .populate("subCategoryIdOrData")
      .sort({ subCategoryIdOrData: 1 });

    res.json({
      msg: "VariantTypes retrieved successfully.",
      variantTypes,
    });
  } catch (error) {
    return next([500, error.message]);
  }
};

const getVariantTypesBySubcategoryId = async (req, res, next) => {
  try {
    const subCategoryId = req.params.id;
    const variantTypes = await VariantType.find({
      subCategoryIdOrData: subCategoryId,
    })
      .populate("subCategoryIdOrData")
      .sort({ subCategoryIdOrData: 1 });
    res.json({ variantTypes });
  } catch (error) {
    return next([500, error.message]);
  }
};

const updateVariantType = async (req, res, next) => {
  try {
    const vtid = req.params.id;
    const { name, subCategoryId } = req.body;

    const result = await VariantType.findByIdAndUpdate(
      vtid,
      { name, subCategoryIdOrData: subCategoryId },
      { new: true },
    );
    if (!result) {
      return next([404, "Variant Type Not Found"]);
    }
    res.json({ msg: "Variant Type updated successfully." });
  } catch (error) {
    return next([500, error.message]);
  }
};

export {
  createVariantType,
  getVariantTypes,
  getVariantTypesBySubcategoryId,
  updateVariantType,
};
