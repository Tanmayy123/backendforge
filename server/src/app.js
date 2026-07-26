const express = require('express');

const app = express();
app.use(express.json());

app.use(express.urlencoded({ extended: true }));

app.get("/", (req, res)=>{
    res.status(200).json({
        success:true,
        message:"Server is running. Welcome to Backend Forge"
    })
    // res.send("Server is running");
})

module.exports = app;
