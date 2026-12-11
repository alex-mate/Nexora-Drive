import { Router } from "express";
import uploadController from "../controllers/uploadController.js";
import uploadMiddleware from "../middleware/uploadMiddleware.js";
import isAuthenticated from "../middleware/authMiddleware.js";
const uploadRouter = Router();

uploadRouter.get("/upload", isAuthenticated,uploadController.getUpload);
uploadRouter.post("/upload", isAuthenticated,uploadMiddleware.single("file"),uploadController.postUpload);

export default uploadRouter;