import mongoose from "mongoose";
const userSchema=new mongoose.Schema({
    fullName:{
        type:String,
        required:true,
    },
    email:{
        type:String,
        required:true,
        unique:true,

    },
    password:{
        type: String,
        required:true,
        minLength:6,

    },
    bio:{
        type:String,
        default:"",

    },
    nativelanguage:{
        type:String,
        default:"",
    },
    profilepic:{
        type:String,
        default:"",
    },
    learningLanguage:{
        type:String,
        default:"",
    },isOnBoarded:{
        type:Boolean,
        default:false,
    }

},{timestamps:true})
const user=mongoose.model(user,userSchema);
export default user;