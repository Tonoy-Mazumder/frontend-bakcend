import express from 'express'
import { createdProduct } from '../controllers/Product.controller'
export const router = express.Router()
router.post('/create', createdProduct)
