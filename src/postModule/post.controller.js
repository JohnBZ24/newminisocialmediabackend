import postServices from "./post.services.js";
import AppError from "../../utils/error/appError.js";
import { pagenotfound, missingdata } from "./post.error.js";
import sendresponse from "../../utils/sendresponse.js";
import { retrievedposts, updatedPost, deletePost } from "./post.sucres.js";
class postController {
  static async createPost(req, res) {
    try {
      const { content, image } = req.body;
      const userId = req.user._id;
      if (!content) {
        throw new AppError(missingdata.message, missingdata.statusCode);
      }
      const post = await postServices.createPost({ content, image }, userId);

      return sendresponse(
        res,
        {
          statusCode: 201,
          message: "post created succesfully",
        },
        post
      );
    } catch (error) {
      res
        .status(error.statusCode || 500)
        .json({ message: error.message || "internal server error" });
    }
  }
  static async getUserPost(req, res) {
    try {
      const userId = req.user._id;
      const posts = await postServices.getUserPosts(userId);
      /* res.status(200).json({
        success: true,
        message: "Posts retrieved successfully",
        count: posts.length,
        data: posts,
      });*/

      return sendresponse(res, {
        statusCode: 200,
        message: "post retrieved succesfylly",
        data: posts,
      });
    } catch (error) {
      res
        .status(error.statusCode || 500)
        .json({ message: error.message || "internal server error" });
    }
  }
  static async updatePost(req, res) {
    try {
      const userId = req.user._id;
      const { postId } = req.params; //{}without these we get  all the params
      const updateData = req.body;
      const updatedPost = await postServices.updatePost(
        postId,
        userId,
        updateData
      );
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

  static async deletePost(req, res) {
    try {
      const { postId } = req.params;
      const userId = req.user._id;
      const deleteUser = await postServices.deletePost(postId, userId);
      return sendresponse(res, {
        statusCode: 200,
        message: "Post deleted successfully",
      });
    } catch (error) {
      res
        .status(error.statusCode || 500)
        .json({ message: error.message || "internal server error" });
    }
  }
}
export default postController;
