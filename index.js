import "dotenv/config";
if (!process.env.PORT || !process.env.MONGO_URL) dotenv.config();

import express from "express";
import mongoose from "mongoose";
import morgan from "morgan";
import cors from "cors";

import authRouter from "./routes/authRouter.js";
import categoryRouter from "./routes/categoryRouter.js";
import errorHandler from "./common/errorHandler.js";
import { getObjectUrl, getUploadUrl, getUploadUrls } from "./common/upload.js";
import subCategoryRouter from "./routes/subCategoryRouter.js";
import brandRouter from "./routes/brandRouter.js";
import variantTypeRouter from "./routes/variantTypeRouter.js";
import productRouter from "./routes/productRouter.js";

const PORT = process.env.PORT || 3000;
const DB = process.env.MONGO_URL;

const app = express();

app.use(cors({ origin: "*" }));
app.use(morgan("dev"));
app.use(express.json({ limit: "16kb" }));
app.use(express.urlencoded({ extended: true, limit: "16kb" }));

app.use("/public/email", express.static("public/email"));
app.use("/public/common", express.static("public/common"));

// Mongoose
mongoose.set(`strictQuery`, true);
mongoose.connect(DB);
const db = mongoose.connection;
db.on("error", (error) => console.error(error));
db.once("open", () => console.log("Connected to Database"));

// Routes
app.use(authRouter);
app.use(productRouter);
app.use(categoryRouter);
app.use(subCategoryRouter);
app.use(brandRouter);
app.use(variantTypeRouter);
app.use("/get-upload-url", getUploadUrl); //S3 Upload
app.use("/get-object-url", getObjectUrl); //S3 Get
app.use("/get-upload-urls", getUploadUrls); //S3 Multi-Upload

app.get("/", (req, res) => {
  return res.status(200).json({ msg: "I am alive" });
});
app.use(errorHandler);
app.listen(PORT, "0.0.0.0", () => console.log(`Connected at Port ${PORT}`));
