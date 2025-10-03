const userModle = require('../models/user.models')
const foodPartnerModel = require('../models/foodPartner.models.js')
const bcrypt = require('bcryptjs')
const jwt = require('jsonwebtoken')



async function registerUser(req, res) {

    const {fullName , email, password} = req.body;

    const isEmailAlreadyExist = await userModle.findOne({email})

    if (isEmailAlreadyExist) {
       return  res.status(400).json({
            message: "user already exist"
        })
    }

    const hashPassword = await bcrypt.hash(password,10);
    const user = await userModle.create({fullName, email, password:hashPassword});

    const token = jwt.sign({
        token: user._id
    },process.env.JWT_SECRET);

    res.cookie("token",token);
    res.status(201).json({
        message: "user register successfully",
        user : {
            _id : user._id,
            fullName: user.fullName,
            email:user.email
        }
    }) 
}

async function loginUser (req, res) {
    const {email, password} = req.body;
    // check user is exist or not 
    const isUserValide = await userModle.findOne({email})
    

    if(!isUserValide){
        return res.status(404).json({
            message:"user not found. Create Account first"
        })
    }
    // cheack password is valid or not 

    console.log('password',password)
    console.log('hashpassword',isUserValide.password);


    const isValidPassword =  await bcrypt.compare(password, isUserValide.password)
    if(!isValidPassword){
        return res.status(404).json({
            message:"wrong password . please try again"
        })
    }

    const token = jwt.sign({
        token:isUserValide._id
    },process.env.JWT_SECRET)

    res.cookie("token", token)
    res.status(200).json({
        message:"user login successfully"
    })


}


async function logOutUser (req,res){
    res.clearCookie("token");
    res.status(200).json({
        message:"user log out successfully"
    })
}




// food partner controller 

async function foodPartnerRegister(req,res) {
    console.log(req.body)
    const {fullName , email , password} = req.body;

    const isEmailAlreadyExist = await foodPartnerModel.findOne({email});

    if(isEmailAlreadyExist){
        return res.status(400).json({
            message:"user is already exist"
        })
    }

    const hashPassword = await bcrypt.hash(password,10);

    const user = await foodPartnerModel.create({fullName, email, password:hashPassword});

    const token = jwt.sign({token:user._id},process.env.JWT_SECRET);
    res.cookie("token",token);
    res.status(200).json({
        message:"user signup successfully",
        usre:{
            userId: user._id,
            fulName:user.fullName,
            email:user.email
        }
    })
    
}

async function  foodPartnerLogin(req,res) {
    const {email, password} = req.body;

    const isValidPartner = await foodPartnerModel.findOne({email})

    if(!isValidPartner){
        return res.status(404).json({
            message:"email are not exist. Please create account first"
        })
    }

    const isValidPassword = await bcrypt.compare(password, isValidPartner.password);
    if(!isValidPassword){
        return res.status(404).json({
            message:"password not match"
        });
    }

    const token = jwt.sign({token: isValidPartner._id},process.env.JWT_SECRET);
    res.cookie("token",token)
    res.status(200).json({
        message:"partner logged in",
        partner:{
            partnerId: isValidPartner._id,
            fullName:isValidPartner.fullName,
            email:isValidPartner.email
        }
    })
    
}


async function foodPartnerLogOut(req,res) {
    res.clearCookie("token")
    res.status(200).json({
        message:"partner logged out"
    })
    
}

module.exports = {
    registerUser,
    loginUser, 
    logOutUser,
    // foodpartner controller exports
    foodPartnerRegister,
    foodPartnerLogin,
    foodPartnerLogOut
}