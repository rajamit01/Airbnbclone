import mongoose from "mongoose";
import initData from "./data.js"
import listing from "../models/listing.js";
import connectDB from "../config/db.config.js";

connectDB()
const initDB = async() =>{
   await listing.deleteMany({});
   await listing.insertMany(initData.data);
   console.log("data was initialized");
};

initDB();