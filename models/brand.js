import * as mongoose from "mongoose";

const brandSchema = mongoose.Schema(
  {
    uuid: {
      type: String,
      required: [true, "Uuid is required"],
    },
    name: {
      type: String,
      trim: true,
      required: [true, "Brand Name is required"],
    },
    imageUrl: {
      type: String,
      required: [true, "ImageUrl is required"],
    },
    subCategoryIdOrData: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "SubCategory",
      required: [true, "SubCategoryId is required"],
    },
  },
  { timestamps: true },
);

const Brand = mongoose.model("Brand", brandSchema);
export default Brand;
