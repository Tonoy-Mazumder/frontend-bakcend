import express from 'express'
import { createdProduct } from '../controllers/Product.controller'
const router = express.Router()
router.post('/create', createdProduct)
export default router;