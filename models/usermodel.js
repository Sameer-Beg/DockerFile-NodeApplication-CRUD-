import mongoose from "mongoose";

const UserSchema = new mongoose.Schema({
    name : String,
    email : String
})

const usermodel = mongoose.model("usermodel" , UserSchema)

export default usermodel
