import { accountModel } from "../models/account.model.js";
import { ladgerModel } from "../models/ladger.model.js";
const createAccount=async(req,res)=>{
 const user=req.user
 console.log(user)
 
 const data= await accountModel.create({user:user.id})
 return res
 .status(201)
 .json({message:"Account created successfully!",data})


}
const getaccount=async(req,res)=>{
    console.log(req.user)
    const accounts= await accountModel.find({user:req.user.id})
    return res
    .status(200)
    .json({accounts})
}
const getAccountBlanceController=async(req,res)=>{
    const accountId=req.params.accountId
    console.log('this is account id',accountId)
    console.log("this is user id",req.user)
    const account=await accountModel.findOne({
        _id:accountId,
        user:req.user.id
    })
    if(!account){
        return res.
        status(404)
        .json({message:"Account not found"})

    }
    const entries = await ladgerModel.find({ account: account._id })
console.log("this is enteris",entries)
console.log("Account ID from DB",account._id)

    console.log(await account.getBalance())
    
    const balance=await account.getBalance()
    return res.
    status(200)
    .json({
        AccountId:account._id,
        Balance:balance
    })

}
export{createAccount,getaccount,getAccountBlanceController}