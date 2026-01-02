import mongoose from "mongoose";

 const reviewschema = new mongoose.Schema({
    Comment : String,
    rating :{
        type:Number,
        min : 1,
        max:5
    },createdAt:{
        type  : Date,
        default : Date.now()
    }
 });


 const review = mongoose.model("review" , reviewschema);

 export default review;