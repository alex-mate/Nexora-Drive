import { supabase } from "../lib/supabase.js";
import { prisma } from "../lib/prisma.js";

async function loadFile(req, res, next) {
    const id = Number(req.params.fileId);
    if (!/^\d+$/.test(req.params.fileId) || !Number.isSafeInteger(id) || id < 1 || id > 2147483647) {
        return res.status(404).send("File not found");
    }
    const file = await prisma.file.findFirst({ where: { id, userId: req.user.id } });
    if (!file) return res.status(404).send("File not found");
    req.storedFile = file;
    next();
}

function getFile(req, res) {
    res.render("file", { file: req.storedFile });
}

async function downloadFile(req, res, next){
    const file = req.storedFile;
    try{
        const {data, error} = await supabase.storage
            .from("files")
            .createSignedUrl(file.url, 60, {
                download: file.name
            });
        if (error){
            throw error;
        }
        return res.redirect(data.signedUrl);
    } catch (err){
        return next(err);
    }
}

export default { loadFile, getFile, downloadFile };
