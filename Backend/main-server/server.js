import express from "express";
import morgan from "morgan";
const app=express();
app.use(morgan('dev'));
app.get("/",(req,res)=>{
   let sum=0;
   for(let i=0;i<10000000;i++){
    sum+=i
   }
   res.status(200).json({
    message:"Sum is calculated",sum
   })
})
app.listen(3000,()=>{
    console.log("Server is running on port 3000")
})