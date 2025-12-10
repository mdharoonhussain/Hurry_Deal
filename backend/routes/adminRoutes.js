const router = require('express').Router();
const { auth, requireAdmin } = require('../middleware/auth');
const { outOfStock, orders } = require('../controllers/adminController');
const { updateStatus } = require('../controllers/orderController');

router.use(auth, requireAdmin);

router.get('/out-of-stock', outOfStock);
router.get('/orders', orders);
router.put('/orders/:id/status', updateStatus);

module.exports = router;


