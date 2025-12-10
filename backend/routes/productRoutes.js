const router = require('express').Router();
const {
  listProducts,
  getProduct,
  createProduct,
  updateProduct,
  deleteProduct,
  listOutOfStock
} = require('../controllers/productController');
const { auth, requireAdmin } = require('../middleware/auth');

router.get('/', listProducts);
router.get('/out-of-stock', auth, requireAdmin, listOutOfStock);
router.get('/:id', getProduct);
router.post('/', auth, requireAdmin, createProduct);
router.put('/:id', auth, requireAdmin, updateProduct);
router.delete('/:id', auth, requireAdmin, deleteProduct);

module.exports = router;


