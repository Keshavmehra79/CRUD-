const express=require("express")
const route=express.Router();

route.get('/',(req,res)=>{
    res.send("<h1>This is Employeee panel</h1>")
})
route.get('/about',(req,res)=>{
    res.send("<h1>This is Employeee about</h1>")
})
route.get('/service',(req,res)=>{
    res.send("<h1>This is Employeee service</h1>")
})

module.exports=route