import User from "../models/user.js";
import jwt from "jsonwebtoken";

const adminMiddleware = async (req, res, next) => {
  try {
    const bearerToken = req.header("Authorization");
    const token = bearerToken.split(" ")[1];
    if (!token) return next([401, "No Auth Token, Access Denied"]);
    const verified = jwt.verify(token, process.env.JWT_SECRET);

    if (!verified)
      return next([401, "Token verification failed, Authorization Denied"]);
    const user = await User.findById(verified.id);
    if (!user) {
      return next([403, "Log In Expired"]);
    }
    if (user.type != "admin") {
      return next([403, "User does not have Admin Privilages"]);
    }
    next();
  } catch (error) {
    return next([500, error.message]);
  }
};

export default adminMiddleware;
