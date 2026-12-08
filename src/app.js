const express=require("express");
const app=express();

// app.get("/user",(req,res)=>{
//     res.send({"fisrtname":"pavitra","lastname":"herakal"});
// })
// app.post("/user",(req,res)=>{
//     res.send("user is successfully  added");
// })
// app.delete("/user",(req,res)=>{
//     res.send("user is deleted succesfully");
// })
// app.use("/",(req,res)=>{
//     res.send("welcome pavitra");
// })
app.use("/user",(req,res,next)=>{
console.log("requset from user 1");
next();
//res.send("response 1");
},
(req,res,next)=>{
console.log("requset from user 2");
next();
//res.send("response 2");
},
(req,res,next)=>{
console.log("requset from user 3");
res.send("response 3");
}
)
app.listen(7777,()=>{
console.log("server created succesfuly");
});