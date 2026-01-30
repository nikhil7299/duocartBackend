import * as mongoose from "mongoose";

const categorySchema = mongoose.Schema(
  {
    uuid: {
      type: String,
      required: [true, "Uuid is required"],
    },
    name: {
      type: String,
      trim: true,
      required: [true, "Category Name is required"],
    },
    imageUrl: {
      type: String,
      required: [true, "ImageUrl is required"],
    },
  },
  { timestamps: true },
);

const Category = mongoose.model("Category", categorySchema);
export default Category;
