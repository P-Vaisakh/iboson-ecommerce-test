const { default: mongoose } = require("mongoose");

const ProductSchema = new mongoose.Schema({
    name:{
        type: String,
        required: true,
    },
    slug:{
        type: String,
        required: true,
        unique: true
    },
    description:{
        type: String,
        maxLength: 200 
    },
    price: {
        type: Number,
        required: true
    },
    discountPrice:{
        type: Number,
    },
    stock:{
        type: Number,
        required: true
    },
    category:{
        type: String,
        required: true
    },
    images:[String],
    isActive:{
        type: Boolean,
        default: true
    },
    createdAt:{
        type: Date,
    default: Date.now,
    }
})

const Product = mongoose.model("Products", ProductSchema)

module.exports = {Product}