const mongoose=require("mongoose");
const userSchema=new mongoose.Schema({

    email:{
        type:String,
        unique:true,
        required:[true,"email should be unique"],
        trim:true,
        lowercase:true
    },
    password:{
        type:String,
        required:[true,"password should contain 8 characters"],
        min:8
    },
    phone:{
        type:Number,
        required:[true,"must fill number "],
        min: [10,"must enter valid number"]

    },
   
    role:{
        type:String,
        default:"user"
    }
})
module.exports=mongoose.model("User",userSchema);