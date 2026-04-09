import mongoose from "mongoose";

const dbConnection=async()=>{

    try {
        await mongoose.connect(process.env.MONGODB_URI)
        console.log("db connect to your server seccessfully!")
        
    } catch (error) {
        console.error("Something went wrong while connecting to database")
        process.exit(1)
    }
}
export {dbConnection}