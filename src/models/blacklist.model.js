import mongoose from "mongoose";
const blacklistSchema= new mongoose.Schema({
    token:{
        type:String,
        required:[true,"token is required for blocklist"],
        unique:[true,"token is already blocklisted"]
    }
},{timestamps:true})
blacklistSchema.index({createdAt:1},{
    expireAfterSeconds:60*60*24*3
})
const TokenBalcklistModel=mongoose.model("tokenBlocklist",blacklistSchema)
export {TokenBalcklistModel}