import { Router } from "express";
import fileController from "../controllers/fileController.js";
import isAuthenticated from "../middleware/authMiddleware.js";

const fileRouter = Router();

fileRouter.use(isAuthenticated);
fileRouter.use("/:fileId", fileController.loadFile);
fileRouter.get("/:fileId", fileController.getFile);
fileRouter.get("/:fileId/download", fileController.downloadFile);

export default fileRouter;
