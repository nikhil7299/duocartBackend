import { Router } from "express";
import adminMiddleware from "../middlewares/adminMiddleware.js";

import {
  createProduct,
  getProducts,
} from "../controllers/productController.js";

const productRouter = Router();

// Create Product
productRouter.get("/products", getProducts);

// Create Product
productRouter.post("/products", adminMiddleware, createProduct);

export default productRouter;
