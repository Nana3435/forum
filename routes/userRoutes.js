const express = require('express');
const router = express.Router()


// Authentication middleware
const authMiddleware = require('../middleware/authMiddleware')


// user conterollers
const {register, login, checkUser} = require('../controller/userController');

router.post('/login', login);


// // user conterollers


// register route
router.post("/register",register)

// login user
router.post("/login",login)

// check user 
router.get("/check", authMiddleware, checkUser)

module.exports = router