import mongoose from "mongoose";

const coonectDb = async ()=>{
    try{
        await  mongoose.connect("mongodb://localhost:27017/sameeraDockerDB")
        console.log("DB IS CONNECTD ")

    }catch(error){
        console.log(error)
        
    }
}
export default coonectDb