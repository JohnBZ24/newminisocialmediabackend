import express from "express";
import userController from "./user.controller.js";
const router = express.Router();
router.post("/register", userController.register);
router.post("/login", userController.login);
export default router;
//  Export the router so app.js can use it
