import mongoose from "mongoose";
import envConfig from "./config.js";

const connectToDatabase = async ()=>{
    try{
        console.log("control comes here");
        await mongoose.connect(envConfig.mongodbString as string);
        console.log("Connected to database successfully");

        // mongoose.connection.on("connected", ()=>{
        //     console.log("Connected to db successfully")
        //     console.log("after printing what you want")
        // })
    } catch(error){
        console.log("Failed to connect to db !!!");
        process.exit(1);
    }
}
export default connectToDatabase;