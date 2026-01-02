import express from "express";
import listing from "../models/listing.js";
import  wrapasync  from '../utils/wrapasync.js';
import Expresserror from '../utils/express.error.js';
import { error } from 'console';

const router = express.Router();

router.get("/" ,async(req,res)=>{
  const allListing =  await listing.find({});
  res.render("listing/index.ejs" ,{allListing});
})


//new route
router.get("/new", (req,res) =>{
  res.render("listing/new.ejs");
})

//show route

router.get("/:id" ,async(req,res)=>{
  let{id} = req.params;
  const findlisting = await listing.findById(id).populate("review");
  res.render("listing/show.ejs",{listing:findlisting})
})

//create route

router.post("/listing" ,async(req,res,next)=>{

  console.log(req.body.listing);

 const newlisting =  new listing(req.body.listing);
 await newlisting.save();
  req.flash("success","new listing created")
    res.redirect("/listing")}
    
);

//edit route
router.get("/:id/edit", async (req, res) => {
 const foundListing = await listing.findById(req.params.id);
 res.render("listing/edit.ejs", { listing:foundListing});
});

//update route
router.put("/:id" ,async(req,res)=>{
  let {id} = req.params;
  await listing.findByIdAndUpdate(id, {...req.body.listing});
     res.redirect(`/listing/${id}`);
})

//delete route
router.delete("/:id", async(req,res)=>{
  let {id} =req.params;
  let deletedlisting = await listing.findByIdAndDelete(id);
  console.log(deletedlisting);
  res.redirect("/listing");
})

export default router;