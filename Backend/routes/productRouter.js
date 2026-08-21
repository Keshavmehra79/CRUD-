const express=require("express")
const route=express.Router();

route.get("/",(req,res)=>{
    res.send("<h1>This is Product page</h1>")
})
route.get("/about",(req,res)=>{
    res.send("<h1>This is Product  about</h1>")
})
route.get("/contact",(req,res)=>{
    res.send("<h1>This is product contact</h1>")
})

module.exports=route