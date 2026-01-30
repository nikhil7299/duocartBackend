import { Router } from "express";
import {
  createVariantType,
  getVariantTypes,
  getVariantTypesBySubcategoryId,
  updateVariantType,
} from "../controllers/variantTypeController.js";
import adminMiddleware from "../middlewares/adminMiddleware.js";

const variantTypeRouter = Router();

// Get Variant Types
variantTypeRouter.get("/variantTypes", getVariantTypes);
variantTypeRouter.get("/variantTypes/:id", getVariantTypesBySubcategoryId);

// Create Variant Type
variantTypeRouter.post("/variantTypes", adminMiddleware, createVariantType);
variantTypeRouter.put("/variantTypes/:id", adminMiddleware, updateVariantType);

export default variantTypeRouter;
