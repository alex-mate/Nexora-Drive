import passport from "passport";
import { Strategy as LocalStrategy } from "passport-local";
import bcrypt from "bcryptjs";
import { prisma } from "../lib/prisma.js";

passport.use(
    new LocalStrategy(
        {usernameField: "username"},
        async(username,password,done) => {
            try{
                const user = await prisma.user.findUnique({
                    where: { username: username}
                })
                if(!user){
                    return done(null,false,{message:"Incorrect username or password"})
                }
                const match = await bcrypt.compare(password,user.password);
                if(!match){
                    return done(null,false,{message:"Incorrect username or password"});
                }
                return done(null,user);
            }catch (err){
                return done(err);
            }
        }
    )
);

passport.serializeUser((user,done) => {
    done(null, user.id);
});

passport.deserializeUser(async(id,done)=>{
    try{
        const user = await prisma.user.findUnique({
            where: {id: id}
        })
        done(null,user || false);
    }catch(err){
        done(err)
    }
});

export default passport;
    

