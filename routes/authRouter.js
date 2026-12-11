import { Router } from "express";
import { registerValidator, loginValidator } from "../middleware/validators.js";
import authController from "../controllers/authController.js";
import isAuthenticated from "../middleware/authMiddleware.js";

const authRouter = Router();

authRouter.get("/register", authController.getRegister);
authRouter.post("/register",registerValidator,authController.postRegister);
authRouter.get("/login", authController.getLogin);
authRouter.post("/login", loginValidator,authController.postLogin);
authRouter.post("/logout", isAuthenticated, authController.postLogOut);

export default authRouter;
