const express=require("express");
const app=express();

app.get("/user",(req,res)=>{
    res.send({"fisrtname":"pavitra","lastname":"herakal"});
})
app.post("/user",(req,res)=>{
    res.send("user is successfully  added");
})
app.delete("/user",(req,res)=>{
    res.send("user is deleted succesfully");
})
app.use("/",(req,res)=>{
    res.send("welcome pavitra");
})
app.listen(7777,()=>{
console.log("server created succesfuly");
});