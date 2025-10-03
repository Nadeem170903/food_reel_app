const express = require('express');
const route = express.Router();
const foodController = require('../controllers/food.controller')

const authFoodPartner = require('../middlewares/auth.middleware');
const multer = require('multer');
const { routes } = require('../app');
const upload = multer({
    storage: multer.memoryStorage()
})



// create food with protect 

route.post('/', authFoodPartner.authFoodPartner,upload.single('video'), foodController.createFood)


module.exports = route;