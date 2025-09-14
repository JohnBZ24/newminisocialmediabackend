import dotenv from "dotenv";
import pkg from "jsonwebtoken";
import { invalidToken } from "./user.error.js";
import AppError from "../../utils/error/appError.js";
const { verify } = pkg;
dotenv.config();
class Authenticate {
  static async authenticateJwt(req, res, next) {
    const authHeader = req.headers.authorization;
    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return next(new AppError(invalidToken.message, invalidToken.statusCode));
    }
    const token = authHeader.split(" ")[1];
    try {
      const payload = verify(token, process.env.JWT_SECRET);
      req.user = payload;
      next();
    } catch (err) {
      throw new AppError(invalidToken.message, invalidToken.statusCode);
    }
  }
}
export default Authenticate;
