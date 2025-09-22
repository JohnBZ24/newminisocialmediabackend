import dotenv from "dotenv";
import express from "express";
import bodyParser from "body-parser";
import connect from "./src/config/database.js";
import userRoute from "./src/user/user.routes.js";
import Authenticate from "./src/user/authenticator.js";
import postRoute from "./src/postModule/post.routes.js";
import pageRouter from "./src/pagesModule/pages.router.js";

dotenv.config();
const app = express();
const { json, urlencoded } = bodyParser;
app.use(urlencoded({ extended: false })); //parses html to js object
connect();
app.use(json());
app.use("/", pageRouter);
app.use("/page", pageRouter);
app.use("/user", userRoute);
app.use("/post", Authenticate.authenticateJwt, postRoute);
app.listen(process.env.PORT || 3000, () => {
  console.log(" listening on port 3000");
});
