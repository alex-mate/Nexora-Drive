import { Router } from "express";
import shareController from "../controllers/shareController.js";


const shareRouter = Router();

shareRouter.get("/:token", shareController.loadShareLink, shareController.getSharedFolder);
shareRouter.get("/:token/files/:fileId/download", shareController.loadShareLink, shareController.downloadSharedFile);

export default shareRouter;
