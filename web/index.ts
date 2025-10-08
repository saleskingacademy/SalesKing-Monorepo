import express from "express";
const app = express();
app.get("/", (_,res)=>res.send("Web OK"));
app.listen(process.env.PORT || 3000, ()=>console.log("Web running"));
