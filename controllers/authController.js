import {prisma} from "../lib/prisma.js";
import { validationResult } from "express-validator";
import bcrypt from "bcryptjs";
import passport from "passport";


function getRegister(req,res){
    res.render("register",{errors: []});
}

async function postRegister(req,res,next){
    const body = req.body || {};
    const value = body.username ;
    const errors = validationResult(req);
    if (!errors.isEmpty()){
        return res.status(400).render("register",{
            errors: errors.array().map(error=> error.msg)
        });
    }
    try {
        const existingUser = await prisma.user.findUnique({
            where: {username: value}
        });
        if (existingUser){
            return res.status(400).render("register",{errors: ["Username is already in use."]});
        }
        const hashedPassword = await bcrypt.hash(req.body.password,10);
        await prisma.user.create({
            data: {
                username: value,
                password: hashedPassword,
            },
        });
        return res.redirect("/");
    } catch (err){
        if (err.code === "P2002"){
            return res.status(400).render("register", {errors: ["Username is already in use"]})
        }
         return next(err);
    }
    
}

function getLogin(req,res){
    res.render("login",{errors:[]});
}

function postLogin(req,res,next){
    
    const errors = validationResult(req);
    if(!errors.isEmpty()){
        return res.status(400).render("login",{
            errors: errors.array().map((error => error.msg))
        });
    }

    passport.authenticate("local",(err,user) => {
        if(err) return next(err);
        if(!user){
            return res.status(401).render("login",{
                errors: ["Incorrect username or password"]
            });
        }
        req.logIn(user,(err) => {
            if(err) return next(err);
            return res.redirect("/");
        });
    })(req,res,next);

}

function postLogOut(req,res,next){
    req.logOut((err) => {
        if (err) return next(err);
        return res.redirect("/");
    })
}

export  default {getRegister,
    postRegister,
    getLogin,
    postLogin,
    postLogOut
}