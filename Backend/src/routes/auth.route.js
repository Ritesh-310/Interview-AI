const express = require('express')
const authController = require('../controllers/auth.controller')
const authMiddleware = require('../middleware/auth.middleware')


const authRouter = express.Router()


authRouter.post("/register",authController.registerUserController,(req,res)=>{})
authRouter.post("/login",authController.loginUserController,(req,res) => {})

authRouter.get("/logout",authController.logoutUserController,(req,res) => {})

authRouter.get("/get-me",authMiddleware.authUser,authController.getMeController,(req,res) => {})


module.exports = authRouter
