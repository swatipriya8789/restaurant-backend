const express = require('express');
const authMiddleware = require('../middlewares/authMiddleware');
const { createFood, getAllFood, getSingleFood, getFoodByRestaurant, updateFood, deleteFood, placeOrder, orderStatus } = require('../controllers/foodControllers');
const adminMiddleware = require('../middlewares/adminMiddleware');

const router = express.Router();

router.post('/create', authMiddleware, createFood)
router.get('/allFood', getAllFood)
router.get('/get/:id', getSingleFood)
router.get('/getFoodByRestaurant/:id', getFoodByRestaurant)
router.put('/update/:id', authMiddleware, updateFood)
router.delete('/delete/:id', authMiddleware, deleteFood)
router.post('/placeorder/:id', authMiddleware, placeOrder)
router.post('/orderStatus/:id', authMiddleware, adminMiddleware, orderStatus)


module.exports = router;