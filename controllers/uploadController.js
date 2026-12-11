import { prisma } from "../lib/prisma.js";
import { supabase } from "../lib/supabase.js";
import { randomUUID } from "node:crypto";
import path from "node:path";

async function getUpload(req,res){
    res.render("upload", { folder: req.folder || null });
}

async function postUpload(req, res, next) {
    if (req.file) {
        let uploadedPath = null;

        try {
            const fileName = randomUUID() + path.extname(req.file.originalname);
            const filePath = `${req.user.id}/${fileName}`;

            const { data, error } = await supabase.storage
                .from("files")
                .upload(filePath, req.file.buffer, {
                    contentType: req.file.mimetype,
                    upsert: false
                });

            if (error) {
                throw error;
            }

            uploadedPath = data.path;
            

            await prisma.file.create({
                data: {
                    name: req.file.originalname,
                    userId: req.user.id,
                    folderId: req.folder?.id ?? null,
                    url: data.path,
                    size: req.file.size
                },
            });

            uploadedPath = null;

            return res.redirect(
                req.folder ? `/folders/${req.folder.id}` : "/"
            );

        } catch (err) {
            if (uploadedPath) {
                try {
                    const { error } = await supabase.storage
                        .from("files")
                        .remove([uploadedPath]);

                    if (error) {
                        console.error("Cleanup failed:", error);
                    }
                } catch (cleanupError) {
                    console.error("Cleanup failed:", cleanupError);
                }
            }

            return next(err);
        }
    } else {
        return res.status(400).send("No file uploaded");
    }
}

export default {
    getUpload,
    postUpload
}
