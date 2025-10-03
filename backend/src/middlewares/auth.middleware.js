const user = require('../models/user.models');
const foodModel = require('../models/foodPartner.models');
const jwt = require('jsonwebtoken');



async function authFoodPartner (req, res, next){

    const token = req.cookies.token;

    if(!token){
        return res.status(401).json({
            message:"user not login please login first"
        })
    }

    try{

        const decode = jwt.verify(token, process.env.JWT_SECRET)
        console.log('this is decode token',decode)

        const foodPartner = await foodModel.findById(decode.token);
        console.log('this is middleware ',foodPartner)

        req.foodPartner = foodPartner
        next()

    } catch (err) {
        res.status(401).json({
            message:"Invalid token"
        })
    }


}

module.exports = {
    authFoodPartner
}