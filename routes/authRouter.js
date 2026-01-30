import { Router } from "express";
import authMiddleware from "../middlewares/authMiddleware.js";
import adminMiddleware from "../middlewares/adminMiddleware.js";
import {
  getUser,
  signUpEmail,
  logInEmail,
  logInGoogle,
  signUpEmailVerify,
  updateUser,
  sendPhoneOTP,
  verifyPhoneOTP,
  logInAdmin,
  getAdmin,
} from "../controllers/authController.js";

const authRouter = Router();

authRouter.post("/auth/signUpEmailVerify", signUpEmailVerify);
authRouter.post("/auth/signUpEmail", signUpEmail);
authRouter.post("/auth/logInEmail", logInEmail);
authRouter.post("/auth/logInGoogle", logInGoogle);
authRouter.post("/auth/logInAdmin", logInAdmin);
authRouter.get("/auth", authMiddleware, getUser);
authRouter.get("/admin", authMiddleware, getAdmin);

authRouter.put("/update-user", authMiddleware, updateUser);
authRouter.post("/send-otp", sendPhoneOTP);
authRouter.post("/verify-otp", authMiddleware, verifyPhoneOTP);

export default authRouter;
