const {Router}=require("express")
const authController=require("../controller/authController")

const authRouter=Router();

/**
 * @route POST /api/auth/register
 * @description Register a new user
 * @access Public
 */

authRouter.post("/register",authController.RegisterUsercontroller)

/**
 * @route POST /api/auth/login
 * @description loging user with email and password
 * @access Public
 */

authRouter.post("/api/login",authController.loginUsercontroller)

module.exports=authRouter;