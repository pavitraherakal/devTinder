const express=require("express");
const app=express();

app.use("/test",(req,res)=>{
    res.send("test url is created test");
});
app.use("/hello",(req,res)=>{
    res.send("hello url is created hello");
});
app.use("/",(req,res)=>{
    res.send("welcome pavitra");
})
app.listen(7777,()=>{
console.log("server created succesfuly");
});