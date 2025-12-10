const router = require('express').Router();
const { auth, requireAdmin } = require('../middleware/auth');
const { createOrder, getMyOrders, getAllOrders, updateStatus } = require('../controllers/orderController');

router.post('/', auth, createOrder);
router.get('/me', auth, getMyOrders);
router.get('/', auth, requireAdmin, getAllOrders);
router.put('/:id/status', auth, requireAdmin, updateStatus);

module.exports = router;


