const { Router } = require("express");
const authController = require("../controllers/auth.controller");
const authMiddleware = require("../middlewares/auth.middleware");

const authRouter = Router();

/**
 * @route POST /api/auth/register
 * @description Register a new user
 * @access public
 */
authRouter.post("/register", authController.registerUser);

/**
 * @route POST /api/auth/login
 * @description Logins a user
 * @access public
 */
authRouter.post("/login", authController.loginUser);

/**
 * @route GET /api/auth/logout
 * @description Clear token from user cookie and add token in blacklist
 * @access public
 */
authRouter.get("/logout", authController.logoutUser);

/**
 * @route GET /api/auth/user-details
 * @description get the current logged-in user details
 * @access private
 */
authRouter.get("/user-details", authMiddleware.authUser, authController.getUserDetails);

module.exports = authRouter;