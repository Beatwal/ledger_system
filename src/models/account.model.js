import mongoose from "mongoose";
import { ladgerModel } from "./ladger.model.js";
const accountSchema=new mongoose.Schema({
    user:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"user",
        required:[true,"Account must be associate with user"],
        index:true
    },
    status:{
        type:String,
        enum:{
            values:["ACTIVE","FROZEN","CLOSE"],
            message:"status can be either ACTIVE FROZEN CLOSE"
        },
        default:"ACTIVE"
    },
    currency:{
        type:String,
        required:[true,"Currency is required for creating account"],
        default:"THB"
    }
},{timestamps:true})
accountSchema.methods.getBalance=async function () {
    const balanceData=await ladgerModel.aggregate([
        {$match:{account:this._id}},
        {
            $group:{
                _id:null,
                totalDebit:{
                    $sum:{
            $cond:[
                {$eq:["$type","DEBIT"]},
                "$amount",
                0
            ]
        }},
        totalCredit:{
            $sum:{
                $cond:[
                    {$eq:["$type","CREDIT"]},
                    "$amount",
                    0
                ]
            }
        }
    }},
    {$project:{
        _id:0,
        balance:{$subtract:["$totalCredit","$totalDebit"]}
    }}
    ])
    if(balanceData.length===0){
        return 0
    }
    return balanceData[0].balance
}

accountSchema.index({user:1,status:1})
const accountModel=mongoose.model("account",accountSchema)
export {accountModel}