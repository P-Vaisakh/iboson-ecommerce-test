const express = require('express')
const cors = require('cors')
const authRouter = require('./routes/auth.routes')
const userRouter = require('./routes/user.routes')
const errorHandler = require('./middlewares/errorMiddleware')

const app = express()

app.use(cors())
app.use(express.json())

app.get('/health', (_, res)=>{
    res.status(200).json({message: "OK"})
})

app.use('/api/auth', authRouter)
app.use('/api/users', userRouter)

app.use(errorHandler)

module.exports = app 

