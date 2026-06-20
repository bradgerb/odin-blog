const { Router } = require("express");
const authenticationRoutes = Router();
const authenticationController = require("../controllers/authenticationController.js");
const verifyToken = require("../middleware/verifyToken.js");

authenticationRoutes.post("/login", authenticationController.login);
authenticationRoutes.post("/register", authenticationController.register);
authenticationRoutes.post("/logout", authenticationController.logout);
authenticationRoutes.post("/currentUser", verifyToken, authenticationController.getCurrentUser);

module.exports = authenticationRoutes;