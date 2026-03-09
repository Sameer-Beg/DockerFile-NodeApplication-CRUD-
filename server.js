import express from "express"
import coonectDb from "./config/db.js"
import usermodel from "./models/usermodel.js";

const app = express();

app.get("/" , (req , res)=>{
    return res.json({
        message:"Docker is a open source platform for helping developer to ship , run and build application inside the containers"
    })
})


// create
app.get("/create" , async (req , res)=>{
    let createduser = await usermodel.create({
        name : "sammer",
        email:"sameer@gmail.com"
    })
    res.send(createduser)
})


const port = 5000
coonectDb()
app.listen(port ,()=>{
    console.log(`server is runig on the port port ${port}`)
})