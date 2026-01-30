import { Router } from "express";
import {
  createSubCategory,
  getSubCategories,
  getSubCategoriesByCategoryId,
  updateSubCategory,
} from "../controllers/subCategoryController.js";
import authMiddleware from "../middlewares/authMiddleware.js";
import adminMiddleware from "../middlewares/adminMiddleware.js";

const subCategoryRouter = Router();

//Get ALL
subCategoryRouter.get("/subCategories", getSubCategories);
//Get By CategoryId
subCategoryRouter.get("/subCategories/:id", getSubCategoriesByCategoryId);

//Create SubCategory
subCategoryRouter.post("/subCategories", adminMiddleware, createSubCategory);

//Update SubCategory
subCategoryRouter.put("/subCategories/:id", adminMiddleware, updateSubCategory);

export default subCategoryRouter;
