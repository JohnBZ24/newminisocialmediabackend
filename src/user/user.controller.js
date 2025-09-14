import sendresponse from "../../utils/sendresponse.js";
import userService from "./user.services.js";
import { signUpUserSchema, loginUserSchema } from "./user.validation.js";
import { validator } from "../../utils/joi/validator.js";
class userController {
  static async register(req, res) {
    try {
      const data = validator(signUpUserSchema, req.body);
      let user = await userService.register(data);
      return sendresponse(res, {
        statusCode: 201,
        message: "user  created",
        data: user,
      });
    } catch (error) {
      res
        .status(error.statusCode || 500)
        .json({ message: error.message || "internal server error" });
    }
  }
  static async login(req, res) {
    try {
      const data = validator(loginUserSchema, req.body);
      let user = await userService.Login(data.email, data.password);
      return sendresponse(res, {
        statuscode: 200,
        message: "succesfull login",
        data: user,
      });
    } catch (error) {
      res
        .status(error.statusCode || 500)
        .json({ message: error.message || "internal server error" });
    }
  }
}
export default userController;
