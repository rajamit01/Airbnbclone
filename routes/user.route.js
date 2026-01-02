import express from 'express';
import User from '../models/user.model.js';

const router = express.Router();

router.get("/signup",(req,res)=>{
   
    res.render("users/signup.ejs")
})

router.post("/signup",async(req,res) =>{
    let{username,email,password} = req.body;
    const newUser = new User({email, username});
   const registerUser = await User.register(newUser , password);
   req.flash("success","welcome to airbnb");
   res.redirect("/listing");
})


router.get("/login",(req,res)=>{
    res.render("users/login.ejs")
})





export default router;