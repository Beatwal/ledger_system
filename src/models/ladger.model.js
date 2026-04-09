import mongoose, { Schema } from "mongoose";
const ladgerSchema= new mongoose.Schema({
    account:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"account",
        required:[true,"ladger must be associated wiht account"],
        index:true,
        immutable:true
    },
    amount:{
        type:Number,
        required:[true,"amount is required for creating for leadger entry"],
        immutable:true
    },
    transction:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"transcation",
        required:[true,"ladger must be associated wiht transcation"],
        index:true,
        immutable:true,
    },
    type:{
        type:String,
        enum:{
            values:["CREDIT","DEBIT"],
            message:"Types can be either CREDIT or DEBIT"
        },
        required:[true,"leadger type is required"],
        immutable:true
    }
},{timestamps:true})

const PreventledgerModification=function(){
    throw new Error ("leadger entries are immutable and cannot be modified or deleted",)
    
}
ladgerSchema.pre("findOneAndUpdate",PreventledgerModification)
ladgerSchema.pre("updateOne", PreventledgerModification)
ladgerSchema.pre("updateMany", PreventledgerModification)
ladgerSchema.pre("findOneAndReplace", PreventledgerModification)
ladgerSchema.pre("findOneAndDelete", PreventledgerModification)
ladgerSchema.pre("deleteOne", PreventledgerModification)
ladgerSchema.pre("deleteMany", PreventledgerModification)
ladgerSchema.pre("replaceOne", PreventledgerModification)
ladgerSchema.pre("remove", PreventledgerModification)

const ladgerModel=mongoose.model("ladger",ladgerSchema)
export {ladgerModel}