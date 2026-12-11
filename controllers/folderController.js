import { prisma } from "../lib/prisma.js";
import { validationResult } from "express-validator";

async function getFolders(req, res) {
    const [folders, files] = await Promise.all([
        prisma.folder.findMany({ where: { userId: req.user.id }, orderBy: { name: "asc" } }),
        prisma.file.findMany({ where: { userId: req.user.id, folderId: null }, orderBy: { uploadedAt: "desc" } }),
    ]);
    res.render("folders", { folders, files });
}

async function loadFolder(req, res, next) {
    const id = Number(req.params.folderId);
    if (!/^\d+$/.test(req.params.folderId) || !Number.isSafeInteger(id) || id < 1 || id > 2147483647) {
        return res.status(404).send("Folder not found");
    }
    const folder = await prisma.folder.findFirst({ where: { id, userId: req.user.id } });
    if (!folder) return res.status(404).send("Folder not found");
    req.folder = folder;
    next();
}

function getCreateFolder(req, res) {
    res.render("folderForm", { folder: null, name: "", errors: [] });
}

async function postCreateFolder(req, res) {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
        return res.status(400).render("folderForm", {
            folder: null,
            name: typeof req.body?.name === "string" ? req.body.name : "",
            errors: errors.array().map(error => error.msg),
        });
    }
    const folder = await prisma.folder.create({ data: { name: req.body.name, userId: req.user.id } });
    res.redirect(`/folders/${folder.id}`);
}

async function getFolder(req, res) {
    const files = await prisma.file.findMany({
        where: { folderId: req.folder.id, userId: req.user.id },
        orderBy: { uploadedAt: "desc" },
    });
    res.render("folder", { folder: req.folder, files });
}

function getRenameFolder(req, res) {
    res.render("folderForm", { folder: req.folder, name: req.folder.name, errors: [] });
}

async function postRenameFolder(req, res) {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
        return res.status(400).render("folderForm", {
            folder: req.folder,
            name: typeof req.body?.name === "string" ? req.body.name : "",
            errors: errors.array().map(error => error.msg),
        });
    }
    const result = await prisma.folder.updateMany({
        where: { id: req.folder.id, userId: req.user.id },
        data: { name: req.body.name },
    });
    if (!result.count) return res.status(404).send("Folder not found");
    res.redirect(`/folders/${req.folder.id}`);
}

function getDeleteFolder(req, res) {
    res.render("folderDelete", { folder: req.folder });
}

async function postDeleteFolder(req, res) {
    const result = await prisma.folder.deleteMany({ where: { id: req.folder.id, userId: req.user.id } });
    if (!result.count) return res.status(404).send("Folder not found");
    res.redirect("/folders");
}

export default {
    getFolders, loadFolder, getCreateFolder, postCreateFolder, getFolder,
    getRenameFolder, postRenameFolder, getDeleteFolder, postDeleteFolder,
};
