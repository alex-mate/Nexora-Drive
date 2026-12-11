import multer from "multer";

function errorHandler(err, req, res, next) {
    if (err instanceof multer.MulterError) {
        if (err.code === "LIMIT_FILE_SIZE") {
            return res.status(400).send(
                "File must not exceed 5 MB."
            );
        }

        return res.status(400).send(err.message);
    }

    return next(err);
}

export default errorHandler;