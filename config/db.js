import mongoose from "mongoose";
 let connectdb = async()=>{
    try {
        mongoose.connect(process.env.MONGO_URL)
        console.log("connect database");

    }catch (error) {
        console.log("error from db connection", error);
    }
 } 
 export default connectdb;