import express from 'express';
import connectDB from './config/db.config.js';
import ejsmate from "ejs-mate";
import listing from './models/listing.js';
import path from "path";
import { fileURLToPath } from "url";
import methodoverride from "method-override";
import listingrouter from './routes/listing.route.js';
import reviewRoutes from "./routes/review.routes.js";
import session from 'express-session';
import flash from 'connect-flash';
import passport from 'passport';
import Localstrategy from 'passport-local';
import User from './models/user.model.js';
import userRoutes from './routes/user.route.js';
import dotenv from 'dotenv';



// import  from './routes/listing.route.js';




const app = express();
dotenv.config();
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);



app.engine("ejs",ejsmate);
app.set("view engine","ejs");
app.set("views" ,path.join(__dirname,"views"));
app.use(express.urlencoded({extended:true}));
app.use(methodoverride("_method"));
app.use(express.static(path.join(__dirname,"/public")));

const sessionoption ={
  secret:"mysupersecret",
  resave: false,
  saveUninitialized: true
};


// app.get("/", (req,res)=>{
//     res.send("hlw amit")
// })

app.use(session(sessionoption));
app.use(flash());

app.use(passport.initialize());
app.use(passport.session());
// passport.use(new Localstrategy(User.authenticate()));

// passport.serializeUser(User.serializeUser());
// passport.deserializeUser(User.deserializeUser());


// app.get("/testlisting" ,async(req,res) =>{
//     let samplelisting = new listing({
//         title:"my home",
//         description:"by the beach",
//         price:1200,
//         location:"Goa",
//         country:"India"

//     });
//    await samplelisting.save();
//    console.log("sample was save");
//    res.send("successful testing");
// });

// app.use("/" ,listings);

app.use((req,res,next)=>{
  res.locals.success = req.flash("success");
  next();
})

//review

app.use("/listing/:id/reviews", reviewRoutes);


app.use('/listing',listingrouter);
app.use("/",userRoutes);

connectDB();

// app.all("*" ,(req,res,next) =>{
//   next(new Expresserror(404, "page not found"))
// })
// app.use((error, req, res, next) => {
//   const { statusCode = 500, message = "Something went wrong" } = error;
//   res.status(statusCode).render("error", { message });
// });



app.listen(8080 , ()=>{
    console.log("server is runnning on port 8080");
})
