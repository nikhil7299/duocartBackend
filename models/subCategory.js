import * as mongoose from "mongoose";

const subCategorySchema = mongoose.Schema(
  {
    uuid: {
      type: String,
      required: [true, "Uuid is required"],
    },
    name: {
      type: String,
      trim: true,
      required: [true, "SubCategory Name is required"],
    },
    imageUrl: {
      type: String,
      required: [true, "ImageUrl is required"],
    },
    categoryIdOrData: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Category",
      required: [true, "CategoryId is required"],
    },
  },
  { timestamps: true },
);

const SubCategory = mongoose.model("SubCategory", subCategorySchema);
export default SubCategory;
