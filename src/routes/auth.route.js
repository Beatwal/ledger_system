import { Router } from "express";
import { registerValidationRule,loginValidationRule } from "../middlewares/validation.middleware.js";
import { userLogin, userLogout, userRegister } from "../controllers/auth.controller.js";
const router=Router()

router.post('/register',registerValidationRule,userRegister)
router.post('/login',loginValidationRule,userLogin)
router.post('/loggout',userLogout)


export default router