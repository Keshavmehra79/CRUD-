const express=require("express")
const route=express.Router();

route.get("/",(req,res)=>{
    res.send("<h1>This is my home page</h1>")
})

route.get("/about",(req,res)=>{
    res.send("<h1>This is my about page</h1>")
})
route.get("/service",(req,res)=>{
    res.send("<h1>This is my service page</h1>")
})
route.get("/contact",(req,res)=>{
    res.send("<h1>This is my contact page</h1>")
})



module.exports=route