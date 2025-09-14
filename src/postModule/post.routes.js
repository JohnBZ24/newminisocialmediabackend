import express from "express";
import postController from "./post.controller.js";
const router = express.Router();
router.post("/createPost/", postController.createPost);
router.get("/getMyPosts", postController.getUserPost);
router.put("/updatePost/:postId", postController.updatePost);
router.delete("/deletePost/:postId", postController.deletePost);
export default router;
