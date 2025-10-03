const mongoose = require('mongoose');
const schema = mongoose.Schema;


const userSchema = new schema({
    fullName:{
        type:String,
        required:true
    },
    email:{
        type:String,
        required:true,
        unique:true
    },
    password:{
        type:String,
    }
}, 
    {
        timestamps:true
    }
)



const userModle = mongoose.model('user',userSchema)

module.exports = userModle
