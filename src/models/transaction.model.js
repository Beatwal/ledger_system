import mongoose from "mongoose";
const transcationSchema=new mongoose.Schema({
    fromAccount:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"account",
        required:[true,"transcation must be associate with account"],
        index:true,
    },
    toAccount:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"account",
        required:[true,"transcation must be associate with account"],
        index:true,
    },
    status:{
        type:String,
        enum:{
            values:["PENDING","COMPLETED","FAILED","REVERSE"],
            message:"status can be either PENDING,COMPLETED,FAILED or REVERSE"
        }
    },
    amount:{
        type:Number,
        required:[true,"amount is required for creating a transcation"],
        min:[0,"transcation can't be negative"]
    },
    idempotencykey:{
        type:String,
        required:[true,"idempotencykey is required for creating a transcation"],
        index:true,
        unique:true
    }
},{timestamps:true})
const transcationModel=mongoose.model("transcation",transcationSchema)
export {transcationModel}