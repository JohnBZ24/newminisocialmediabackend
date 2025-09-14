import dotenv from "dotenv";
import pkg from "jsonwebtoken";
import { invalidToken } from "./user.error";
import AppError from "../../utils/error/appError";
const { verify } = pkg;
dotenv.config();
export default function authenticateJwt(req, res, next) {
  const authHeader = req.headers.authorization;
  if (!authHeader.startsWith("Bearer ")) {
    throw new AppError(invalidToken.message, invalidToken.statusCode);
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
