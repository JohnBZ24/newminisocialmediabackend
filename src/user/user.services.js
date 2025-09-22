import userModel from "./user.model.js";
import bcrypt from "bcryptjs";
import dotenv from "dotenv";
import pkg from "jsonwebtoken";
import AppError from "../../utils/error/appError.js";
import * as userException from "./user.error.js";
import pageModel from "../pagesModule/page.model.js";

dotenv.config();
const { hash, compare } = bcrypt;
const { sign, verify } = pkg;
class userService {
  static async findUserByEmail(email) {
    return userModel.findOne({ email });
  }
  static async signJwt(userPayload) {
    return sign(userPayload, process.env.JWT_SECRET, { expiresIn: "30d" });
  }

  static async register(reqBody) {
    const hashedPass = await hash(reqBody.password, 12);
    if (await this.findUserByEmail(reqBody.email)) {
      throw new AppError(
        userException.userAlreadyExist.message,
        userException.userAlreadyExist.statusCode
      );
    }
    const nuser = await new userModel({
      email: reqBody.email,
      Name: reqBody.name,
      password: hashedPass,
    }).save();
    await new pageModel({
      name: `${reqBody.name}`,
      headerInfo: `this is ${reqBody.name} official page`,
    }).save();
    return nuser;
  }

  static async Login(email, password) {
    const user = await this.findUserByEmail(email);
    if (!user) {
      throw new AppError(
        userException.userNotFound.message,
        userException.userNotFound.statusCode
      );
    }
    const checkPass = await compare(password, user.password);
    if (!checkPass) {
      throw new AppError(
        userException.userNotFound.message,
        userException.userNotFound.statusCode
      );
    }
    const token = await this.signJwt({ _id: user._id });
    return { token };
  }
}
export default userService;
