import { prisma } from "../lib/prisma.js";
import { supabase } from "../lib/supabase.js";

function getShareForm(req, res) {
    res.render("shareForm", {
        folder: req.folder, duration: "7", errors: [], shareLink: null,
    });
}

async function postShareFolder(req, res) {
    const duration = typeof req.body?.duration === "string" ? req.body.duration.trim() : "";
    const days = Number(duration);
    const expiresAt = new Date(Date.now() + days * 24 * 60 * 60 * 1000);

    if (!/^\d+$/.test(duration) || !Number.isSafeInteger(days) || days < 1 || Number.isNaN(expiresAt.getTime())) {
        return res.status(400).render("shareForm", {
            folder: req.folder,
            duration,
            errors: ["Enter a positive whole number of days within the supported date range."],
            shareLink: null,
        });
    }

    const shareLink = await prisma.shareLink.create({
        data: { folderId: req.folder.id, expiresAt },
    });

    res.status(201).render("shareForm", {
        folder: req.folder, duration, errors: [], shareLink,
    });
}

async function loadShareLink(req, res, next) {
    res.set("Cache-Control", "no-store");
    res.set("Referrer-Policy", "no-referrer");
    const shareLink = await prisma.shareLink.findUnique({
        where: { token: req.params.token },
        include: { folder: true },
    });
    if (!shareLink || !shareLink.folder) return res.status(404).send("Share link not found");
    if (shareLink.expiresAt <= new Date()) return res.status(410).send("Share link has expired");
    req.shareLink = shareLink;
    next();
}

async function getSharedFolder(req, res) {
    const shareLink = req.shareLink;
    const files = await prisma.file.findMany({
        where: { folderId: shareLink.folderId, userId: shareLink.folder.userId },
        orderBy: { uploadedAt: "desc" },
        select: { id: true, name: true },
    });
    if (shareLink.expiresAt <= new Date()) return res.status(410).send("Share link has expired");
    res.render("sharedFolder", { shareLink, files });
}

async function downloadSharedFile(req, res) {
    const id = Number(req.params.fileId);
    if (!/^\d+$/.test(req.params.fileId) || !Number.isSafeInteger(id) || id < 1 || id > 2147483647) {
        return res.status(404).send("File not found");
    }
    const shareLink = req.shareLink;
    const file = await prisma.file.findFirst({
        where: { id, folderId: shareLink.folderId, userId: shareLink.folder.userId },
    });
    if (!file) return res.status(404).send("File not found");

    const expiresIn = Math.min(60, Math.floor((shareLink.expiresAt.getTime() - Date.now()) / 1000));
    if (expiresIn < 1) return res.status(410).send("Share link has expired or is about to expire");

    const { data, error } = await supabase.storage.from("files").createSignedUrl(file.url, expiresIn, {
        download: file.name,
    });
    if (error) throw error;
    if (shareLink.expiresAt <= new Date()) return res.status(410).send("Share link has expired");
    // Signing happens remotely. Use the response time as a conservative upper
    // bound so a slow signing request cannot expose a URL outliving the share.
    if (Date.now() + expiresIn * 1000 > shareLink.expiresAt.getTime()) {
        return res.status(503).send("Could not generate a download within the remaining share duration. Please retry.");
    }
    res.redirect(data.signedUrl);
}

export default { getShareForm, postShareFolder, loadShareLink, getSharedFolder, downloadSharedFile };
