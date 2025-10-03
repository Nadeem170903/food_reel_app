const foodModle = require('../models/food.model');
const { uploadFile } = require('../services/storage.services');
const { v4: uuid } = require('uuid')



async function createFood(req, res) {

   console.log('this is req foodpartner', req.foodPartner)

   const foodItem = await foodModle.create({
      name: req.body.name,
      description: req.body.description,
      videoURI: (await uploadFile(req.file.buffer, uuid())).url,
      foodPartner: req.foodPartner.id

   });


   console.log(foodItem);

   res.status(200).json({
      message: 'food added successfully'
   })




}

module.exports = {
   createFood
}