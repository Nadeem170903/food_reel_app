const express = require('express');
const router  = express.Router();
const authController = require('../controllers/auth.controller')




// user authentication routes
router.post('/user/register', authController.registerUser);
router.post('/user/login', authController.loginUser);
router.post('/user/logOut',authController.logOutUser)


// food partner authentication routes

router.post('/partner/register',authController.foodPartnerRegister);
router.post('/partner/login', authController.foodPartnerLogin);
router.post('/partner/logOut', authController.foodPartnerLogOut)






module.exports = router;