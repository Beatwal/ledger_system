
import { cookie } from "express-validator";
import { userModel } from "../models/users.model.js";
import jwt from "jsonwebtoken"
import { TokenBalcklistModel } from "../models/blacklist.model.js";


const userRegister=async(req,res)=>{
const{email,name,password}=req.body
const isuserAlreadyExists=await userModel.findOne({email:email})
if(isuserAlreadyExists){
    return res
    .status(409)
    .json({message:"user already exists",status:"failed"})
}
const user=await userModel.create({email,name,password})
const token= jwt.sign({id:user._id},process.env.JWT_PRIVATE_KEY,{expiresIn:"3d"})
res.cookie("token",token,{httpOnly:true,
    maxAge:3*24*60*60 *1000
})

 res
.status(201)
.json({message:"User Register successfully!",user})
 

}

const userLogin=async(req,res)=>{
    const {email,password}=req.body
    const user=await userModel.findOne({email:email}).select("+password")
    if(!user){
        return res
        .status(404)
        .json({message:"emial ",status:"failed"})
    }
    const isValid=await user.IspasswordValid(password)
    if(!isValid){
                return res
        .status(404)
        .json({message:"email or password is wrong",status:"failed"})
    }
    const token=jwt.sign({id:user._id},process.env.JWT_PRIVATE_KEY,{expiresIn:"3d"})
    res.cookie("token",token)
    return res
    .status(200)
    .json({message:"user login successfully",user})
}

const userLogout= async(req,res)=>{
    const token=req.cookies.token|| req.headers.authorization?.split("")[1]
  if(!token){
    return res
    .status(400)
    .json({message:"user logged out successfully"})
  }

 res.clearCookie('token'); 
 await TokenBalcklistModel.create({
  token
 })
 res
 .status(200)
 .json({message:"user loggout successfully"}) 
}
export{userRegister,userLogin,userLogout}