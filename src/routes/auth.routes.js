const express = require("express")
const { registerUser, loginUser } = require("../controllers/auth.controller")
const validateInputData = require("../middlewares/validate")
const { userRegistrationSchema } = require("../models/user")
const router = express.Router()

router.post('/register', validateInputData(userRegistrationSchema), registerUser)
router.post('/login', loginUser)

module.exports = router