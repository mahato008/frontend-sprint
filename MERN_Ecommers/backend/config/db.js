import mongoose from "mongoose";


const connectDB = async () => {
    try{
        await mongoose.connect(process.env.MONGO_URI);
        console.log("Mongo db connected scuusesfully");

    }catch(error){
        console.error(`Error: ${error.message}`)

    }
}
export default connectDB;