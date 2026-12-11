import "dotenv/config";
import express from "express";
import path from "node:path";
import expressSession from "express-session";
import { PrismaSessionStore } from "@quixo3/prisma-session-store";
import passport from "./config/passport.js";
import authRouter from "./routes/authRouter.js";
import { prisma} from "./lib/prisma.js";
import indexRouter from "./routes/indexRouter.js";
import uploadRouter from "./routes/uploadRouter.js";
import folderRouter from "./routes/folderRouter.js";
import fileRouter from "./routes/fileRouter.js";
import shareRouter from "./routes/shareRouter.js";
import errorHandler from "./middleware/errorMiddleware.js";


const app = express();
const __dirname = import.meta.dirname;

app.set("views", path.join(__dirname,"views"));
app.set("view engine", "ejs");

app.use(express.urlencoded({ extended: true}));
app.use(express.static(path.join(__dirname,"public")));

app.use(
    expressSession({
        cookie: {
            maxAge: 7 * 24 * 60 * 60 * 1000
        },
        secret: process.env.SECRET,
        resave: false,
        saveUninitialized: false,
        store: new PrismaSessionStore(
            prisma,
            {
                checkPeriod: 2 * 60 * 1000,
                dbRecordIdIsSessionId: true,
                dbRecordIdFunction: undefined,
            }
        ) 
    })  
);

app.use(passport.initialize());
app.use(passport.session());

app.use("/",authRouter);
app.use("/", indexRouter);
app.use("/",uploadRouter);
app.use("/folders", folderRouter);
app.use("/files", fileRouter);
app.use("/share", shareRouter);

app.use(errorHandler);
const PORT = process.env.PORT || 3000;
app.listen(PORT,(error) =>{
    if (error){
        throw error;
    }
    console.log(`Server is running on port ${PORT}`);
})
