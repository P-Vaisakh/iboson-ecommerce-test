const express = require("express")
const cors = require("cors")
require('dotenv').config()
const authRoutes = require('./routes/auth.routes')
const productRoutes = require('./routes/product.routes')
const errorHandler = require("./middlewares/errorMiddleware")
const rateLimit = require("express-rate-limit");

const app = express()

let corsOptions = {
    origin : [process.env.FRONTEND_URL],
 } 

 const limiter = rateLimit({
    max: 200,
    windowMs: 60 * 60 * 1000,
    message: "Too many request from this IP"
});

app.use(limiter);
app.use(cors(corsOptions))
app.use(express.json())

app.use("/auth", authRoutes)
app.use("/products", productRoutes)

app.use(errorHandler)

module.exports = app