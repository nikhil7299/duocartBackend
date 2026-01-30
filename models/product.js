import * as mongoose from "mongoose";

const productSchema = mongoose.Schema(
  {
    name: {
      type: String,
      trim: true,
      required: [true, "Product Name is required"],
    },
    uuid: {
      type: String,
      required: [true, "Uuid is required"],
    },
    imageUrl: {
      type: String,
      required: [true, "ImageUrl is required"],
    },
    maxPrice: {
      type: Number,
      required: [true, "Max Price is required"],
    },
    offerPrice: {
      type: Number,
      required: [true, "Offer Price is required"],
    },
    hasVariations: {
      type: Boolean,
      required: [true, "Has Variations is required"],
    },
    hasPriceVariations: {
      type: Boolean,
      required: [true, "Has Price Variations is required"],
    },
    rating: {
      type: Number,
      required: [true, "Rating is required"],
    },
    reviewsCount: {
      type: Number,
      required: [true, "Reviews Count is required"],
    },
    salesCount: {
      type: Number,
      required: [true, "Sales Count is required"],
    },
    stockCount: {
      type: Number,
      required: [true, "Stock Count is required"],
    },
    categoryData: {
      type: Map,
      of: String,
      required: [true, "Category Data is required"],
    },
    subCategoryData: {
      type: Map,
      of: String,
      required: [true, "Sub Category Data is required"],
    },
    brandData: {
      type: Map,
      of: String,
      required: [true, "Brand Data is required"],
    },
  },
  { timestamps: true },
);

const Product = mongoose.model("Product", productSchema);
export default Product;
