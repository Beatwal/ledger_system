import { body, validationResult } from "express-validator";

async function validateresult(req,res,next) {
    const errors=validationResult(req)
    if(!errors.isEmpty()){
        return res.status(422).json({
            error:errors.array()
        })
    }
    next()
}

const registerValidationRule=[
    body("email")
    .isEmail()
    .withMessage("Invalid email"),

  body("name")
    .notEmpty()
    .isString()
    .withMessage("Name is required"),

  body("password")
    .isLength({ min: 8 })
    .withMessage("Password must be at least 8 characters"),
    validateresult
]
const loginValidationRule=[
    body("email")
    .isEmail()
    .withMessage("Invalid email"),

  body("password")
    .isLength({ min: 8 })
    .withMessage("Password must be at least 8 characters"),
    validateresult
]
export{registerValidationRule,loginValidationRule}