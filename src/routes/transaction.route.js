import { Router } from "express";
import { authMiddleware, authSystemUserMiddleware } from "../middlewares/auth.middleware.js";
import { createInitialfundsTransaction, createTransaction } from "../controllers/transaction.controller.js";

const router=Router()
router.post("/",authMiddleware,createTransaction)
router.post("/system/initial-funds",authSystemUserMiddleware,createInitialfundsTransaction)
export default router