import express from "express"
import cookieParser from "cookie-parser"
import authroute from "./routes/auth.route.js"
import accountroute from "./routes/account.route.js"
import  transactionRoute  from "./routes/transaction.route.js"


const app=express()
app.use(express.json())
app.use(express.urlencoded({extended:true}))
app.use(cookieParser())
app.get("/",(req,res)=>{
    res.send("your application is successfully deployed")
})
app.use("/api/auth",authroute)
app.use("/api/account",accountroute)
app.use("/api/transaction",transactionRoute)

export {app}