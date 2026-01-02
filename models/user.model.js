import mongoose from "mongoose";

const userschema = new mongoose.Schema({
    email:{
        type:String,
        required:true

    }
})


// userschema.plugin(passportLocalMongoose());

const User = mongoose.model('User',userschema);

export default User;