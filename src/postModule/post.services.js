import AppError from "../../utils/error/appError.js";
import postModel from "./post.model.js";
import { pagenotfound, missingdata } from "./post.error.js";
class postServices {
  static async createPost(reqBody, userId) {
    const post = new postModel({
      userId: userId,
      content: reqBody.content,
      image: reqBody.image,
    }).save();
    return post;
  }
  static async getUserPosts() {
    return await postModel
      .find({ userId })
      .populate("userId", "name,email")
      .populate("likes", "username")
      .sort({ createdAt: -1 });
  }
  static async updatePost(postId, userId, updateData) {
    if (!postId || !userId) {
      throw new AppError(missingdata.message, missingdata.statusCode);
    }
    const post = await postModel.find({ _id: postId, userId: userId });
    if (!post) {
      throw new AppError(pagenotfound.message, pagenotfound.statusCode);
    }
  }
  static async deletePost() {}
}
