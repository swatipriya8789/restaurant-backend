const express= require('express');
const authMiddleware = require('../middlewares/authMiddleware');
const { createRestaurants, getAllRestaurants, getRestaurantByID, deletedRestaurant } = require('../controllers/restaurantControllers');
const router = express.Router();

router.post('/createRestaurants', authMiddleware, createRestaurants);

router.get('/allRestaurants', getAllRestaurants);

router.get('/get/:id', getRestaurantByID);

router.delete('/delete/:id',authMiddleware, deletedRestaurant)


module.exports = router