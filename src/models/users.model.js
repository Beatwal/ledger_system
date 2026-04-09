import mongoose from "mongoose";
import bcrypt from "bcrypt"
const userSchema=new mongoose.Schema({
    email:{
        type:String,
        trim:true,
        lowercase:true,
        required:[true,"email is required"],
        match:[/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,"Please enter a valid email address"   ],
        unique:true
    },
    name:{
           type:String,
        trim:true,
         required:[true,"name is required"],
         match:[/^[a-zA-Z\s.-]+$/,"Name can contain on letters and spaces"]
    },
    password:{
        type:String,
        required:[true,"password is required"],
        match: [
    /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&]).{8,}$/,
    "Password must be 8+ chars, include upper, lower, number, special char"
  ],
  select:false
    },
    systemUser:{
        type:Boolean,
        default:false,
        immutable:true,
        select:false

    }
    
   
},{timestamps:true})
userSchema.pre("save",async function(next){
    if(!this.isModified("password")){
        return next()
    }
    const hash=await bcrypt.hash(this.password,10)
    return this.password=hash 
    next()
})
userSchema.methods.IspasswordValid=async function(password){
    const passwordcheck=await bcrypt.compare(password,this.password)
    return passwordcheck
}
const userModel=mongoose.model("user",userSchema)
export {userModel}