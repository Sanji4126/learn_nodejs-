require("dotenv").config();
const express = require("express");
const app = express();
const port= 5000;
const path = require("path");
const userRoute = require("./Routes/userRoute");

app.use(express.json());
app.use(express.urlencoded({extended:true}));
app.use(express.static(path.join(__dirname,"Public")));

app.use("/", userRoute);
app.listen(port,()=>{
    console.log(`server is Running with: http://localhost:${port}:`)
});