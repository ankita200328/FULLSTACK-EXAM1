import express from "express"
import {uservalidatelogin} from "../middlewares/user.validate.js"
import {uservalidatesignup} from "../middlewares/user.validate.js"
import {loginusercontroller} from "../controller/auth.controllers.js"
import { registerusercontroller } from "../controller/auth.controllers"
let authRouters = express.Router()

authRouters.post("/signup", uservalidatesignup, registerusercontroller)

authRouters.post("/login", uservalidatelogin, loginusercontroller)
export default authRouters