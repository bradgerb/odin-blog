const { Router } = require("express");
const adminPostRoutes = Router();
const postController = require("../controllers/postController.js");
const verifyToken = require("../middleware/verifyToken.js"); //check if user is logged in
const verifyAdmin = require("../middleware/verifyAdmin.js"); //check if user is admin

adminPostRoutes.use(verifyToken, verifyAdmin);
//routes only admin users can access
adminPostRoutes.get("/", postController.getAllPostsWithAuthors);
adminPostRoutes.get("/:postId", postController.getPostWithAuthor);
adminPostRoutes.get("/:postId/comments", postController.getCommentsOfPost);

adminPostRoutes.post("/", postController.createNewPost);
adminPostRoutes.post("/:postId/comments", postController.createNewComment);

adminPostRoutes.put("/:postId", postController.updatePost);
adminPostRoutes.put("/:postId/status", postController.updatePostStatus) //updates whether post is published to public and when
adminPostRoutes.put("/:postId/comments/:commentId", postController.updateComment) 

adminPostRoutes.delete("/:postId", postController.deletePost);
adminPostRoutes.delete("/:postId/comments/:commentId", postController.deleteComment)

module.exports = adminPostRoutes;