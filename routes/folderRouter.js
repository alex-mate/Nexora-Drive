import { Router } from "express";
import folderController from "../controllers/folderController.js";
import shareController from "../controllers/shareController.js";
import uploadController from "../controllers/uploadController.js";
import isAuthenticated from "../middleware/authMiddleware.js";
import uploadMiddleware from "../middleware/uploadMiddleware.js";
import { folderValidator } from "../middleware/validators.js";

const folderRouter = Router();

folderRouter.use(isAuthenticated);
folderRouter.get("/", folderController.getFolders);
folderRouter.get("/new", folderController.getCreateFolder);
folderRouter.post("/new", folderValidator, folderController.postCreateFolder);

folderRouter.use("/:folderId", folderController.loadFolder);
folderRouter.get("/:folderId", folderController.getFolder);
folderRouter.get("/:folderId/share", shareController.getShareForm);
folderRouter.post("/:folderId/share", shareController.postShareFolder);
folderRouter.get("/:folderId/rename", folderController.getRenameFolder);
folderRouter.post("/:folderId/rename", folderValidator, folderController.postRenameFolder);
folderRouter.get("/:folderId/delete", folderController.getDeleteFolder);
folderRouter.post("/:folderId/delete", folderController.postDeleteFolder);
folderRouter.get("/:folderId/upload", uploadController.getUpload);
folderRouter.post("/:folderId/upload", uploadMiddleware.single("file"), uploadController.postUpload);

export default folderRouter;
