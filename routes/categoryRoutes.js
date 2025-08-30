const express = require('express');
const authMiddleware = require('../middlewares/authMiddleware');
const { createCategory, getAllCategories, updateCategory, deleteCategory } = require('../controllers/categoryControllers');
const router = express.Router();

router.post('/create', authMiddleware, createCategory)
router.get('/getAll', getAllCategories)
router.post('/update/:id', authMiddleware, updateCategory)
router.delete('/delete/:id', authMiddleware, deleteCategory)

module.exports = router