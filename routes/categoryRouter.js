import { Router } from "express";
import {
  createCategory,
  deleteCategory,
  getCategories,
  getCategoryById,
  updateCategory,
} from "../controllers/categoryController.js";
import authMiddleware from "../middlewares/authMiddleware.js";
import adminMiddleware from "../middlewares/adminMiddleware.js";

const categoryRouter = Router();

categoryRouter.get("/categories", getCategories);
categoryRouter.get("/categories/:id", getCategoryById);
categoryRouter.post("/categories", adminMiddleware, createCategory);
categoryRouter.put("/categories/:id", adminMiddleware, updateCategory);
categoryRouter.delete("/categories/:id", adminMiddleware, deleteCategory);

export default categoryRouter;
