import AppError from "../../utils/error/appError.js";
import postModel from "./post.model.js";
import { pagenotfound, missingdata } from "./post.error.js";
class postServices {
  static async createPost(reqBody, userId) {
    const post = await new postModel({
      userId: userId,
      content: reqBody.content,
      image: reqBody.image,
    }).save();
    return post;
  }
  static async getUserPosts(userId) {
    const posts = await postModel
      .find({ userId: userId })
      .populate("userId", "name email")
      .populate("likes", "username")
      .sort({ createdAt: -1 });
    console.log("Service: Found posts:", posts);
    return posts;
  }
  static async updatePost(postId, userId, updateData) {
    if (!postId || !userId) {
      throw new AppError(missingdata.message, missingdata.statusCode);
    }
    const post = await postModel.findOne({ _id: postId, userId: userId });
    if (!post) {
      throw new AppError(pagenotfound.message, pagenotfound.statusCode);
    }
    const allowedUpdates = ["content", "image"];
    const updates = {};
    for (const key of allowedUpdates) {
      if (updateData[key] !== undefined) {
        updates[key] = updateData[key];
      }
    }
    if (Object.keys(updates).lenght === 0) {
      throw new AppError("No valid fields to update", 400);
    }
    const updatedPost = await postModel.findOneAndUpdate(
      { _id: postId, userId: userId },
      { $set: updates },
      {
        new: true, //return the updated document
        runValidators: true, //run schema validation
      }
    );
    if (!updatedPost) {
      throw new AppError("Failed to update post", 500);
    }
    return updatedPost;
  }
  static async deletePost(postId, userId) {
    if (!postId || !userId) {
      throw new AppError(missingdata.message, missingdata.statusCode);
    }
    const result = await postModel.deleteOne({ _id: postId, userId });

    if (result.deletedCount === 0) {
      throw new AppError(pagenotfound.message, pagenotfound.statusCode);
    }

    return result;
  }
}

export default postServices;
