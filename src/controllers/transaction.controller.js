import { transcationModel } from "../models/transaction.model.js";
import { accountModel } from "../models/account.model.js";
import { ladgerModel } from "../models/ladger.model.js";
import mongoose from "mongoose";


const createTransaction=async(req,res)=>{
    const {fromAccount,toAccount,amount,idempotencykey}=req.body
    if(!fromAccount || !toAccount || !amount || !idempotencykey){
        return res
        .status(400)
        .json({message:"fromAccount,toAccount,amount and idempotencykey are required"})
    }
    const fromUserAccount=await accountModel.findOne({_id:fromAccount})
    console.log("this is fromUserAccount",fromUserAccount)
    const toUserAccount=await accountModel.findOne({_id:toAccount})
    console.log("this is toUserAccount",toUserAccount)
    if(!fromUserAccount || !toUserAccount){
        return res
        .status(400)
        .json({message:"Invalid fromAccount or toAccount"})
    }
    const isTransatactionAlreadyExist=await transcationModel.findOne({
        idempotencykey:idempotencykey
    })
    if(isTransatactionAlreadyExist){
        if(isTransatactionAlreadyExist.status==="COMPLETED"){
            return res
            .status(200)
            .json({
                message:"transaction already processed",
                transaction:isTransatactionAlreadyExist
            })
        }
        if(isTransatactionAlreadyExist.status==="PENDING"){
            return res
            .status(200)
            .json({
                message:"transaction is still processing"
            })
        }
        if(isTransatactionAlreadyExist.status==="FAILED"){
            return res
            .status(500)
            .json({
                message:"transaction processing failed, please retry"
            })
        }
        if(isTransatactionAlreadyExist.status==="REVERSE"){
            return res
            .status(200)
            .json({message:"transaction was reversed ! please retry"})
        }
    }
    if(fromUserAccount.status!=="ACTIVE"||toUserAccount.status!=="ACTIVE"){
        return res
        .status(400)
        .json({message:"Both fromUserAccount and toUserAccount must be ACTIVE to process transaction"})
    }
    const balance= await fromUserAccount.getBalance()
    if(balance<amount){
        return res
        .status(400)
        .json({message:`Insufficient balance! your current balance is ${balance}`})
    }
   
  let transaction;
    try {
        const session=await mongoose.startSession()
        session.startTransaction()
    
         transaction = (await transcationModel.create([{
        fromAccount,
        toAccount,
        amount,
        idempotencykey,
        status: "PENDING"
    }],{session}))[0]
        const debitLedgerEntry=await ladgerModel.create([{
            account:fromAccount,
            amount:amount,
            transction:transaction._id,
            type:"DEBIT"
        }],{session})
        await(()=>{
            return new promises ((resolve)=>{
                setTimeout( resolve,100*1000);
            })
        })()
        const creditLedgerEntry=await ladgerModel.create([{
            account:toAccount,
            amount:amount,
            transction:transaction._id,
            type:"CREDIT"
        }],{session})
        await transcationModel.findOneAndUpdate(
            {_id:transaction._id},
            {status:"COMPLETED"},
            {session}
        )
     
     await transaction.save({session})
     await session.commitTransaction()
     session.endSession()
    } catch (error) {
        return res.status(400)
        .json({message:"transaction is PENDING due to some issue please retry after sometime!"})
    }
 return res.status(201).json({
    message: "Transaction successful",
    transaction
})

}
const createInitialfundsTransaction=async(req,res)=>{
    const {toAccount,amount,idempotencykey}=req.body
    if(!toAccount||!amount|| !idempotencykey){
        return res
        .status(400)
        .json({message:"to Account,amount and idempotencykey are required"})
    }
    const toUserAccount=await accountModel.findOne({_id:toAccount})
    if(!toUserAccount){
        return res
        .status(400)
        .json({message:"Invalid to Account"})
    }
    console.log(req.user.id)
    const fromUserAccount=await accountModel.findOne({
        user:req.user.id
    })
    console.log("this is to  user",toUserAccount)
    console.log("this is from user account",fromUserAccount)

   
    if(!fromUserAccount){
        return res
        .status(400)
        .json({message:"system user account not found"})
    }
    const session=await mongoose.startSession()
    session.startTransaction()
    const transaction= new transcationModel({
        fromAccount:fromUserAccount._id,
        toAccount,
        amount,
        idempotencykey,
        status:"PENDING"
    })
    const debitLedgerEntry=await ladgerModel.create([{
        account:fromUserAccount._id,
         amount:amount,
         transction:transaction._id,
         type:"DEBIT"
    }],{session})
    const creditLedgerEntry=await ladgerModel.create([{
        account:toAccount,
        amount:amount,
        transction:transaction._id,
        type:"CREDIT"
    }],{session})
    transaction.status="COMPLETED"
    await transaction.save({session})
    
    await session.commitTransaction()
    session.endSession()
    
    return res
    .status(201)
    .json({message:"Initial funds transcation complete successfully",transaction:transaction})
}

export{createInitialfundsTransaction,createTransaction}