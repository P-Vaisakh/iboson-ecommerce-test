const express = require("express")
const { createNewProduct, getAllProducts } = require("../controllers/product.controller")
const router = express.Router()

router.post('/', createNewProduct)
router.get('/', getAllProducts)

module.exports = router