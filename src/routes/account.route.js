import { Router } from "express";
import { createAccount, getaccount, getAccountBlanceController } from "../controllers/account.controller.js";
import { authMiddleware } from "../middlewares/auth.middleware.js";
const router=Router()

router.post("/",authMiddleware,createAccount)
router.get("/",authMiddleware,getaccount)
router.get("/balance/:accountId",authMiddleware,getAccountBlanceController)

export default router