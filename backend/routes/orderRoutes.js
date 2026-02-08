const express = require('express');
const router = express.Router();
const { createOrder, getUserOrders, getAllOrders, updateOrder } = require('../controllers/orderController');
const authMiddleware = require('../middleware/authMiddleware');
const adminMiddleware = require('../middleware/adminMiddleware');

router.post('/', authMiddleware, createOrder);
router.get('/my', authMiddleware, getUserOrders);
router.get('/', authMiddleware, adminMiddleware, getAllOrders);
router.put('/:id', authMiddleware, adminMiddleware, updateOrder);

module.exports = router;
