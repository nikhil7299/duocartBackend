
import jwt from "jsonwebtoken";


const authMiddleware = async (req, res, next) => {
    try {

        const bearerToken = req.header("Authorization");
        const token = bearerToken.split(" ")[1];
        if (!token)
            return next([401, "No Auth Token, Access Denied"]);
        const verified = jwt.verify(token, process.env.JWT_SECRET);

        if (!verified)
            return next([401, "Token verification failed, Authorization Denied"]);

        req.userId = verified.id;
        req.token = token;
        next();
    } catch (error) {
        return next([500, error.message]);

    }
};

export default authMiddleware;
