import jwt from "jsonwebtoken"
import { userModel } from "../models/users.model.js"
import { TokenBalcklistModel } from "../models/blacklist.model.js"

const authMiddleware=async(req,res,next)=>{
const token=req.cookies.token||req.headers.authorization.split(" ")[1]
if(!token){
    return res
    .status(409)
    .json({
        message:"Unauthorized user",
        status:"failed"
    })
    
}
const blacklist=await TokenBalcklistModel.findOne({
    token:token
})
if (blacklist){
    return res
    .status(401)
    .json({message:"unauthorized access, token is invalid"})
}
try {
   const decode= jwt.verify(token,process.env.JWT_PRIVATE_KEY)
   console.log("this is middleware",decode)
   req.user=decode
   next()
    
} catch (error) {
     return res
    .status(409)
    .json({
        message:"Unauthorized user",
        status:"failed"})
}
}
const authSystemUserMiddleware=async(req,res,next)=>{
    const token=req.cookies.token||req.headers.authorization.split(" ")[1]
    if(!token){
        return res
    .status(409)
    .json({
        message:"Unauthorized user",
        status:"failed"
    })
    
    }
    const blacklist=await TokenBalcklistModel.findOne({
    token:token
})
if (blacklist){
    return res
    .status(401)
    .json({message:"unauthorized access, token is invalid"})
}
    try {
        const decode= jwt.verify(token,process.env.JWT_PRIVATE_KEY)
        const user=await userModel.findById(decode.id).select("systemUser")
        if(!user.systemUser){
            return res.
            status(403)
            .json({message:"Forbidden access, not a system User"})
        }
    
        req.user=user
        next()
        
    } catch (error) {
        
     return res
    .status(409)
    .json({
        message:"Unauthorized user",
        status:"failed"})

        
    }
}
export {authMiddleware,authSystemUserMiddleware}