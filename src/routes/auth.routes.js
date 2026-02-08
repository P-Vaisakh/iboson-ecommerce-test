const express = require('express')
const { createNewUser, loginUser } = require('../controllers/auth.controller')

const router = express.Router()

router.post('/register', createNewUser)
router.post('/login', loginUser)

module.exports = router