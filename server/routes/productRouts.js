import express from 'express';
import { createProduct, deleteProduct, getAllProducts, getProductById, updateProduct } from '../controllers/productController.js';
import { protect, adminOnly } from '../config/authMiddleware.js';

const router = express.Router();


router.get('/all', getAllProducts);
router.get('/:id', getProductById);


router.post('/create', protect, adminOnly, createProduct);
router.put('/update/:id', protect, adminOnly, updateProduct);
router.delete('/delete/:id', protect, adminOnly, deleteProduct);

export default router;
