const mongoose = require('mongoose');

function connectDB(){
    mongoose.connect('mongodb://127.0.0.1:27017/zomato_clone')
    .then(()=>{
        console.log("DB connected");
    })
    .catch((err)=>{
        console.log("DB connection error", err);
    })
}

module.exports = connectDB;
