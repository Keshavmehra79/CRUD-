const express=require("express")
const app=express();
const stuRoute=require("./routes/studentRouter")
const empRouter=require("./routes/empRouter")
const proRouter=require("./routes/productRouter")
app.use("/student",stuRoute)

app.use("/employee",empRouter)
app.use("/product",proRouter)
app.listen(9000,()=>{
    console.log("Server Running.........")
})