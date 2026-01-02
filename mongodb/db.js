// const db = require('db');
const mongoose = require('mongoose');

mongoose.connect("mongodb://localhost:27017/userdata")
.then(() =>{
    console.log("Database is connected");
})
.catch((err) =>{
    console.log("Data connection filed",err)
})