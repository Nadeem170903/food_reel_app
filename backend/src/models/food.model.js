const mongoose = require('mongoose');


const foodSchema = new mongoose.Schema({
    name:{
        type:String,
        require:true
    },
    description:{
        type:String,
        required:true
    },
    videoURI:{
        type:String,
        required:true
    },
    foodPartner:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"foodPartner"
    }
});

const foodModel = mongoose.model("food", foodSchema);

module.exports = foodModel;