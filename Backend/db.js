import mongoose from "mongoose";
import dotenv from "dotenv";

dotenv.config();

const USERNAME = process.env.DB_USERNAME;
const PASSWORD = process.env.DB_PASSWORD;

const Connection = () =>{
    
   
    const MONGODB_URL = `mongodb://localhost:27017/wellness`

    mongoose.connect(MONGODB_URL, {useNewUrlParser: true});

    mongoose.connection.on('connected' , () =>{
        console.log("Database is connected")
    })

    mongoose.connection.on('disconnected', ()=>{
        console.log("Database is disconnected")
    })

    mongoose.connection.on('error', ()=>{
        console.log("error while connecting to database")
    })
}

export default Connection;