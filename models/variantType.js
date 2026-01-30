import * as mongoose from "mongoose";

const variantTypeSchema = mongoose.Schema(
  {
    name: {
      type: String,
      trim: true,
      required: [true, "Brand Name is required"],
    },
    subCategoryIdOrData: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "SubCategory",
      required: [true, "SubCategoryId is required"],
    },
  },
  { timestamps: true },
);

const VariantType = mongoose.model("VariantType", variantTypeSchema);
export default VariantType;
