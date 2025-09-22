import pageModel from "./page.model.js";
import { noPageFound } from "./page.error.js";
import AppError from "../../utils/error/appError.js";
class pageServices {
  static async getAllPages() {
    try {
      const pages = await pageModel.find({}).limit(20).populate("posts");
      return pages;
    } catch (error) {
      throw new AppError(noPageFound.message, noPageFound.statusCode);
    }
  }

  static async getPage(userId) {
    try {
      const page = await pageModel.findOne({ userId }).populate("posts");
      return page;
    } catch (error) {
      throw new AppError(noPageFound.message, noPageFound.statusCode);
    }
  }
  static async updatePage(pageId, userId, updateData) {
    try {
      const page = await pageModel.findOne({ _id: postId, userId: userId });
      if (!page) {
        throw new AppError(noPageFound.message, noPageFound.statusCode);
      }
      const allowedUpdates = ["headerInfo", "name"];
      const updates = {};
      for (const key of allowedUpdates) {
        if (updateData[key] !== undefined) {
          updates[key] = updateData[key];
        }
      }
      const updatedPage = await pageModel.findOneAndUpdate(
        {
          _id: pageId,
          userId: userId,
        },
        { $set: updates },
        {
          new: true,
          runValidators: true,
        }
      );
      return updatedPage;
    } catch (error) {
      throw new AppError("no valid fields to update", 400);
    }
  }
}
export default pageServices;
