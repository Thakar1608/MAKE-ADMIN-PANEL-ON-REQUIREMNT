import mongoose from "mongoose";

const connectDB = async()=>{
    try{
        await mongoose.connect("mongodb://localhost:27017/serverDB");
        console.log('database is connected successfully');
        
    }
    catch(err){
        console.log('failed to connect database.');
    }
}

export default connectDB;