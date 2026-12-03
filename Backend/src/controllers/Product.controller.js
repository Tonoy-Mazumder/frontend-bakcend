import Product from "../models/product.model"

export const createdProduct = async (req, res) => {
    try {
        const { name, slug, description, price, rating } = req.body
        const productData = await Product.create({ name, slug, description, price, rating })
        res.status(201).json({
            message: 'Product created successfully',
            productData,
        })
    }
    catch (error) {
        res.status(400).json({
            success: false,
            message: '',
            error: error.message
        })
    }
}
