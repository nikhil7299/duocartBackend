import { Router } from "express";
import {
  createBrand,
  getBrands,
  getBrandsBySubCategoryId,
  updateBrand,
} from "../controllers/brandController.js";
import adminMiddleware from "../middlewares/adminMiddleware.js";

const brandRouter = Router();

//Get Brands
brandRouter.get("/brands", getBrands);
//Get BrandsBySubCategoryId
brandRouter.get("/brands/:id", getBrandsBySubCategoryId);

//Create Brand
brandRouter.post("/brands", adminMiddleware, createBrand);

//Update Brand
brandRouter.put("/brands/:id", adminMiddleware, updateBrand);

export default brandRouter;
