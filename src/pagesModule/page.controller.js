import pageServices from "./page.services";
import AppError from "../../utils/error/appError";
import { retrieve_err } from "./page.error.js";
import sendresponse from "../../utils/sendresponse";
class pageController {
  static async getAllPages(req, res) {
    try {
      const pages = pageServices.getAllPages();
      return sendresponse(res, {
        statuscode: 201,
        message: "page retirieved succesfully",
        pages,
      });
    } catch (error) {
      res
        .status(error.statusCode || 500)
        .json({ message: error.message || "internal server error" });
    }
  }
  static async getPage(req, res) {
    try {
      const { userId } = req.body;
      const pages = pageServices.getPage(userId);
      sendresponse(res, { message: " success", statuscode: 200 }, pages);
    } catch (error) {
      res
        .status(error.statusCode || 500)
        .json({ message: error.message || "internal server error" });
    }
  }
  static async updatePage(req, res) {
    try {
      const userId = req.user._id;
      const { pageId } = req.params;
      const updatedData = req.body;
      const updated = pageServices.updatePage(pageId, userId, updatedData);
      return sendresponse(
        res,
        {
          statusCode: 200,
          message: "post updated succesfully ",
        },
        updatedPost
      );
    } catch (error) {
      res
        .status(error.statusCode || 500)
        .json({ message: error.message || "internal server error" });
    }
  }
}
export default pageController;
