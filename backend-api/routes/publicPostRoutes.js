const { Router } = require("express");
const postRoutes = Router();
const postController = require("../controllers/postController.js");
const verifyToken = require("../middleware/verifyToken.js"); //check if user is logged in

// //routes anyone can access, logged in or not
postRoutes.get("/", postController.getAllPublishedPostsWithAuthors);
postRoutes.get("/:postId", postController.getPublishedPostWithAuthor);
postRoutes.get("/:postId/comments", postController.getCommentsOfPublishedPost);

// //routes only logged in users can access, regardless of user privileges
postRoutes.post("/:postId/comments", verifyToken, postController.createNewCommentOnPublishedPost); //post comment on published post ONLY, implement in controller!!!
postRoutes.put("/:postId/comments/:commentId", verifyToken, postController.updateCommentOnPublishedPost) //not checking for admin. users can modify own comments, implemented in controller
postRoutes.delete("/:postId/comments/:commentId", verifyToken, postController.deleteCommentOnPublishedPost)//not checking for admin. users can delete own comments, implemented in controller

module.exports = postRoutes;